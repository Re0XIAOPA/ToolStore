#!/usr/bin/env node
/**
 * GitHub Releases 轮询脚本
 *
 * 策略（固定方案）：
 *   每 2 小时跑一轮（由 .github/workflows/sync-releases.yml 的 cron 触发），
 *   串行请求 + ETag 条件请求 + 限流保护，一次性遍历全部有仓库的工具，默认上限 50 个仓库。
 *
 * 配置优先级：环境变量 > scripts/release-sync.json > 内置默认值
 *   REPO_LIMIT      本轮最多遍历多少个仓库，0 表示不限，默认 50
 *   SYNC_DELAY_MS   两次请求之间的间隔，默认 900ms
 *   GITHUB_TOKEN    有 token 时配额从 60 次/小时提到 5000 次/小时
 *   GITHUB_MIRROR   反代地址，覆盖 GITHUB_API，例如 https://gh-proxy.com/https://api.github.com
 *   HTTPS_PROXY     本地代理，如 http://127.0.0.1:7897；有就自动挂到 fetch 上
 *   WAIT_ON_LIMIT=1 配额耗尽时硬等重置（默认直接失败退出，避免卡住半小时）
 *   DRY_RUN=1       只打印结果，不写 src/data/releases.json
 *
 * 用法：npm run sync
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOOLS_FILE = path.join(ROOT, 'src', 'data', 'tools.ts');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'releases.json');
const STORES_FILE = path.join(ROOT, 'src', 'data', 'stores.json');
const CONFIG_FILE = path.join(ROOT, 'scripts', 'release-sync.json');

const DEFAULTS = { limit: 50, delayMs: 900, maxRetries: 3, api: 'https://api.github.com' };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
const log = (...args) => console.log('[sync]', ...args);

/** 有代理就挂给全局 fetch；没有就用直连 */
async function setupProxy() {
  const proxy =
    process.env.HTTPS_PROXY ||
    process.env.https_proxy ||
    process.env.ALL_PROXY ||
    process.env.all_proxy ||
    '';
  if (!proxy) return;

  try {
    // undici 是 astro 的传递依赖，装好就有；用 EnvHttpProxyAgent 让它自己读 env
    const { EnvHttpProxyAgent, setGlobalDispatcher } = await import('undici');
    setGlobalDispatcher(new EnvHttpProxyAgent());
    log(`已启用代理 ${proxy.replace(/\/\/.*@/, '//***@')}`);
  } catch (error) {
    log(`代理未启用（undici 不可用：${error.message}），继续直连`);
  }
}

async function loadConfig() {
  let file = {};
  try {
    file = JSON.parse(await readFile(CONFIG_FILE, 'utf8'));
  } catch {
    /* 没有配置文件就用默认值 */
  }

  const rawLimit = process.env.REPO_LIMIT ?? file.limit ?? DEFAULTS.limit;
  const limit = Number(rawLimit);

  return {
    limit: Number.isFinite(limit) && limit >= 0 ? limit : DEFAULTS.limit,
    delayMs: Number(process.env.SYNC_DELAY_MS ?? file.delayMs ?? DEFAULTS.delayMs) || DEFAULTS.delayMs,
    maxRetries: Number(file.maxRetries ?? DEFAULTS.maxRetries) || DEFAULTS.maxRetries,
    api: String(
      process.env.GITHUB_API ?? process.env.GITHUB_MIRROR ?? file.api ?? DEFAULTS.api,
    ).replace(/\/$/, ''),
    token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '',
    dryRun: process.env.DRY_RUN === '1',
    waitOnLimit: process.env.WAIT_ON_LIMIT === '1',
  };
}

/** 从 tools.ts 里抽出 slug 与 owner/repo，避免再维护一份仓库清单 */
function extractRepos(source) {
  const found = new Map();
  const re = /slug:\s*'([^']+)'[\s\S]{0,900}?repo:\s*'https:\/\/github\.com\/([^']+)'/g;
  for (const match of source.matchAll(re)) {
    const slug = match[1];
    const repo = match[2]
      .replace(/\/+$/, '')
      .replace(/\.git$/, '')
      .toLowerCase();
    if (!found.has(repo)) found.set(repo, slug);
  }
  return [...found.entries()].map(([repo, slug]) => ({ repo, slug }));
}

async function readCache() {
  try {
    const parsed = JSON.parse(await readFile(OUT_FILE, 'utf8'));
    if (parsed && typeof parsed === 'object' && parsed.repos) return parsed;
  } catch {
    /* 文件不存在或坏掉时重建 */
  }
  return { generatedAt: null, limit: DEFAULTS.limit, repos: {} };
}

/** App Store 缓存：{ generatedAt, apps: { <id>: {...} } } */
async function readStoreCache() {
  try {
    const parsed = JSON.parse(await readFile(STORES_FILE, 'utf8'));
    if (parsed && typeof parsed === 'object' && parsed.apps) return parsed;
  } catch {
    /* 重建 */
  }
  return { generatedAt: null, apps: {} };
}

/** 从 tools.ts 里抽出所有 apps.apple.com 链接里的数字 id */
function extractAppIds(source) {
  const ids = new Set();
  for (const match of source.matchAll(/apps\.apple\.com\/[^'"\s]*\/id(\d{6,})/g)) {
    ids.add(match[1]);
  }
  return [...ids];
}

/** iTunes lookup 一次拿一批 App 的版本与价格，不需要 token */
async function lookupApps(ids) {
  if (!ids.length) return { ok: [], failed: 0 };

  const country = process.env.STORE_COUNTRY || 'us';
  const url = `https://itunes.apple.com/lookup?id=${ids.join(',')}&country=${country}&entity=software`;

  let response;
  try {
    response = await fetch(url, { headers: { 'User-Agent': 'ToolStore-release-sync' }, redirect: 'follow' });
  } catch (error) {
    log(`App Store 查询失败：${error.message}`);
    return { ok: [], failed: ids.length };
  }

  if (!response.ok) {
    log(`App Store 查询失败：HTTP ${response.status}`);
    return { ok: [], failed: ids.length };
  }

  const body = await response.json();
  const apps = (body.results ?? []).map((app) => ({
    id: String(app.trackId ?? ''),
    version: String(app.version ?? ''),
    price: Number(app.price) === 0 ? '免费' : String(app.formattedPrice ?? ''),
    currency: String(app.currency ?? ''),
    releasedAt: String(app.currentVersionReleaseDate ?? app.releaseDate ?? '').slice(0, 10),
    url: String(app.trackViewUrl ?? '').replace(/[?&]uo=\d+$/, ''),
  }));

  return { ok: apps.filter((app) => app.id), failed: ids.length - apps.length };
}

function rateLimitGuard(headers) {
  const remaining = Number(headers.get('x-ratelimit-remaining'));
  const reset = Number(headers.get('x-ratelimit-reset')) * 1000;
  if (Number.isFinite(remaining) && remaining <= 1 && Number.isFinite(reset)) {
    const waitMs = reset + 5000 - Date.now();
    if (waitMs > 0) return waitMs;
  }
  return 0;
}

async function request(pathname, etag, cfg) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'ToolStore-release-sync',
  };
  if (cfg.token) headers.Authorization = `Bearer ${cfg.token}`;
  if (etag) headers['If-None-Match'] = etag;

  const response = await fetch(`${cfg.api}${pathname}`, { headers, redirect: 'follow' });
  return response;
}

/** 拉取单个仓库的最新 release，带重试与配额退避 */
async function fetchLatest(repo, etag, cfg) {
  let attempt = 0;

  while (attempt <= cfg.maxRetries) {
    attempt += 1;

    let response;
    try {
      response = await request(`/repos/${repo}/releases/latest`, etag, cfg);
    } catch (error) {
      if (attempt > cfg.maxRetries) return { kind: 'error', detail: error.message };
      await sleep(2000 * attempt);
      continue;
    }

    const status = response.status;

    // 304：带 ETag 命中缓存，不计入配额，直接用上一轮快照
    if (status === 304) return { kind: 'unchanged' };

    if (status === 200) {
      const body = await response.json();
      return {
        kind: 'ok',
        pauseMs: rateLimitGuard(response.headers),
        record: {
          etag: response.headers.get('etag') ?? etag ?? '',
          tag: String(body.tag_name ?? ''),
          publishedAt: String(body.published_at ?? body.created_at ?? ''),
          assets: (body.assets ?? []).map((asset) => ({
            name: String(asset.name ?? ''),
            size: Number(asset.size ?? 0) || undefined,
            browser_download_url: String(asset.browser_download_url ?? ''),
          })),
        },
      };
    }

    if (status === 404) return { kind: 'missing', detail: '该仓库没有正式 release（可能只有 pre-release 或 draft）' };

    if (status === 403 || status === 429) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      const retryAfter = Number(response.headers.get('retry-after'));
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;

      let waitMs = 60000;
      if (remaining === '0' && Number.isFinite(reset)) waitMs = Math.max(1000, reset + 5000 - Date.now());
      else if (Number.isFinite(retryAfter) && retryAfter > 0) waitMs = retryAfter * 1000;

      // 配额耗尽往往要等几十分钟，默认不硬等，直接告诉用户换代理/镜像或加 token
      if (waitMs > 5 * 60 * 1000 && !cfg.waitOnLimit) {
        return {
          kind: 'error',
          detail: `HTTP ${status}，配额耗尽需等待 ${Math.round(waitMs / 60000)} 分钟；加 GITHUB_TOKEN 或 GITHUB_MIRROR，或设 WAIT_ON_LIMIT=1 硬等`,
        };
      }

      if (attempt > cfg.maxRetries) return { kind: 'error', detail: `HTTP ${status}，重试耗尽` };
      log(`命中限流（HTTP ${status}），等待 ${Math.round(waitMs / 1000)}s 后重试 ${repo}`);
      await sleep(waitMs);
      continue;
    }

    if (attempt > cfg.maxRetries) return { kind: 'error', detail: `HTTP ${status}` };
    await sleep(1500 * attempt);
  }

  return { kind: 'error', detail: '未知错误' };
}

/** 拉仓库协议：/repos/{repo} 的 license.spdx_id，查过就存下来，不会反复占配额 */
async function fetchLicense(repo, cfg) {
  try {
    const response = await request(`/repos/${repo}`, undefined, cfg);
    if (!response.ok) return { kind: 'error', detail: `HTTP ${response.status}` };
    const body = await response.json();
    const spdx = String(body.license?.spdx_id ?? '').trim();
    return { kind: 'ok', license: spdx === 'NOASSERTION' ? '' : spdx, pauseMs: rateLimitGuard(response.headers) };
  } catch (error) {
    return { kind: 'error', detail: error.message };
  }
}

async function main() {
  const cfg = await loadConfig();
  await setupProxy();
  if (cfg.api !== DEFAULTS.api) log(`接口：${cfg.api}`);
  const source = await readFile(TOOLS_FILE, 'utf8');
  const repos = extractRepos(source);

  if (!repos.length) {
    log('没有从 tools.ts 里解析到任何 GitHub 仓库，退出');
    process.exit(1);
  }

  const cache = await readCache();

  const total = repos.length;
  const cap = cfg.limit > 0 ? Math.min(cfg.limit, total) : total;
  // 仓库数超过上限时按轮次轮转（每轮 2 小时挪一格），保证每个仓库都会被轮到，
  // 而不是永远只刷前 N 个。轮次序号直接由时间推出来，不需要额外存状态。
  const round = Math.floor(Date.now() / (2 * 60 * 60 * 1000));
  const start = total > 0 ? round % total : 0;
  const rotated = [...repos.slice(start), ...repos.slice(0, start)];
  const targets = rotated.slice(0, cap);
  const skipped = total - targets.length;

  log(
    `共 ${total} 个仓库，本轮遍历 ${targets.length} 个` +
      (cfg.limit > 0 ? `（上限 ${cfg.limit}，可通过 REPO_LIMIT 或 scripts/release-sync.json 调整）` : '（不设上限）') +
      (skipped > 0 ? `，剩余 ${skipped} 个下一轮继续` : '') +
      (cfg.token ? '，已携带 token' : '，未携带 token（60 次/小时）'),
  );

  const nextRepos = { ...cache.repos };

  let ok = 0;
  let unchanged = 0;
  let missing = 0;
  let failed = 0;
  const bumped = [];

  for (const [index, target] of targets.entries()) {
    if (index > 0) await sleep(cfg.delayMs);

    const previous = cache.repos[target.repo];
    const result = await fetchLatest(target.repo, previous?.etag, cfg);

    switch (result.kind) {
      case 'ok': {
        ok += 1;
        const tagChanged = previous?.tag !== result.record.tag;
        nextRepos[target.repo] = result.record;
        if (tagChanged) {
          bumped.push(`${target.slug}: ${previous?.tag ?? '(空)'} → ${result.record.tag}（${result.record.assets.length} 个产物）`);
        } else {
          log(`${target.slug} @ ${result.record.tag}，产物 ${result.record.assets.length} 个`);
        }
        const waitMs = result.pauseMs ?? 0;
        if (waitMs) await sleep(waitMs);
        break;
      }
      case 'unchanged':
        unchanged += 1;
        if (previous) nextRepos[target.repo] = previous;
        log(`${target.slug} 未变化（304）`);
        break;
      case 'missing':
        missing += 1;
        if (previous) nextRepos[target.repo] = previous;
        log(`${target.slug} 跳过：${result.detail}`);
        break;
      default:
        failed += 1;
        if (previous) nextRepos[target.repo] = previous;
        log(`${target.slug} 失败：${result.detail}`);
    }

    // 协议只在没查过时拉一次（快照里存成字符串，查不到就存空串），之后一直复用
    const current = nextRepos[target.repo];
    if (typeof current?.license !== 'string') {
      await sleep(cfg.delayMs);
      const licenseResult = await fetchLicense(target.repo, cfg);
      if (licenseResult.kind === 'ok') {
        const base = current ?? { etag: '', tag: '', publishedAt: '', assets: [] };
        nextRepos[target.repo] = { ...base, license: licenseResult.license };
        log(`${target.slug} 协议：${licenseResult.license || '未声明'}`);
        const waitMs = licenseResult.pauseMs ?? 0;
        if (waitMs) await sleep(waitMs);
      } else {
        log(`${target.slug} 协议获取失败：${licenseResult.detail}`);
      }
    }
  }

  const next = {
    generatedAt: new Date().toISOString(),
    limit: cfg.limit,
    repos: nextRepos,
  };

  const changed = JSON.stringify(cache.repos) !== JSON.stringify(nextRepos);

  log(`本轮结果：成功 ${ok}，未变化 ${unchanged}，无 release ${missing}，失败 ${failed}`);
  if (bumped.length) {
    log('有版本变化的仓库：');
    for (const line of bumped) log(`  - ${line}`);
  }

  if (!changed) {
    log('快照没有变化，不写文件（避免无意义提交）');
  } else if (cfg.dryRun) {
    log('DRY_RUN=1，跳过写入');
  } else {
    await writeFile(OUT_FILE, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
    log(`已写入 ${path.relative(ROOT, OUT_FILE)}`);
  }

  // ---- App Store：版本号与美区价格，一次批量查询全部商店条目 ----
  const storeCache = await readStoreCache();
  const appIds = extractAppIds(source);
  log(`商店条目 ${appIds.length} 个，开始查询 App Store`);
  const storeResult = await lookupApps(appIds);

  const nextApps = { ...storeCache.apps };
  for (const app of storeResult.ok) nextApps[app.id] = app;

  const storeChanged = JSON.stringify(storeCache.apps) !== JSON.stringify(nextApps);
  if (storeResult.ok.length) {
    log(`App Store 成功 ${storeResult.ok.length}，未返回 ${storeResult.failed}`);
  }
  if (!storeChanged) {
    log('商店快照没有变化');
  } else if (cfg.dryRun) {
    log('DRY_RUN=1，跳过写入商店快照');
  } else {
    await writeFile(
      STORES_FILE,
      `${JSON.stringify({ generatedAt: new Date().toISOString(), apps: nextApps }, null, 2)}\n`,
      'utf8',
    );
    log(`已写入 ${path.relative(ROOT, STORES_FILE)}`);
  }

  // ---- 模型榜：只在「早 / 中 / 晚」三个时间点更新，其余轮次跳过 ----
  // cron 是 UTC 00/04/08/12/16/20（北京 08/12/16/20/00/04），这里取北京 08 / 12 / 20 点。
  const hour = new Date().getUTCHours();
  const modelRounds = [0, 4, 12];
  if (process.env.SKIP_MODELS === '1') {
    log('SKIP_MODELS=1，跳过模型榜');
  } else if (!modelRounds.includes(hour) && !process.env.FORCE_MODELS) {
    log(`当前 UTC ${hour} 点不在模型榜刷新时段（0/4/12），本轮跳过`);
  } else {
    log('开始同步模型榜');
    await import('./sync-models.mjs');
  }

  if (ok === 0 && failed === targets.length && targets.length > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('[sync] 崩了：', error);
  process.exit(1);
});

