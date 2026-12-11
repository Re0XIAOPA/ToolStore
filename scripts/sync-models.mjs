#!/usr/bin/env node
/**
 * 模型榜数据同步（OpenRouter 公开模型目录）
 *
 * 为什么用 OpenRouter：它把各家模型的上下文长度、输入/输出价格、模态、是否开源权重
 * 统一成一份免鉴权的 JSON，结构稳定、许可干净，适合在构建期抓取。
 *
 * 评分来源：LMArena（lmarena-ai/leaderboard-dataset）的 text 榜 overall 分类，
 * 由 HuggingFace datasets-server 提供，属于人类偏好对战的 Elo 式评分。
 * 只做「名字对齐」，不插值、不补分：对不上的模型 score 为 null。
 *
 * 输出：src/data/models.json
 * 用法：node scripts/sync-models.mjs [--dry]
 */
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'data', 'models.json');
const API = process.env.MODELS_API || 'https://openrouter.ai/api/v1/models';
const MIN_MODELS = 50;
/** LMArena 的榜单配置：总榜、前端（webdev）、看图（vision），都是 HF datasets-server 的 overall 分类 */
const ARENA_BOARDS = {
  arena: 'text',
  webdev: 'webdev',
  vision: 'vision',
};
const arenaUrl = (config) =>
  `https://datasets-server.huggingface.co/filter?dataset=lmarena-ai%2Fleaderboard-dataset&config=${config}&split=latest&where=%22category%22%3D%27overall%27`;
const ARENA_PAGE = 100;
const EPOCH_ZIP = process.env.EPOCH_ZIP || 'https://epoch.ai/data/benchmark_data.zip';
const MODELS_DEV = process.env.MODELS_DEV_API || 'https://models.dev/api.json';
// OpenRouter Data API：全平台每日 token 用量（top 50 + other），CC BY 4.0，只读数据集、不扣额度
const DATA_API = process.env.OPENROUTER_DATA_API || 'https://openrouter.ai/api/v1/datasets/rankings-daily';
// 取最近 7 天：单日只有 top 50，合并一周才能多对上一些模型
const USAGE_DAYS = 7;
const dry = process.argv.includes('--dry');

const log = (...args) => console.log('[models]', ...args);

/** 价格字段是「每 token 的美元字符串」，换算成每百万 token，保留两位有效数字 */
const perMillion = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n * 1e6 * 100) / 100;
};

/** id 前缀是全小写 slug，直接显示会难看：常见厂商补个正式写法，其余做首字母大写 */
const VENDOR_LABELS = {
  openrouter: 'OpenRouter',
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  'x-ai': 'xAI',
  'meta-llama': 'Meta',
  mistralai: 'Mistral',
  deepseek: 'DeepSeek',
  qwen: 'Qwen',
  nvidia: 'NVIDIA',
  cohere: 'Cohere',
  perplexity: 'Perplexity',
  amazon: 'Amazon',
  microsoft: 'Microsoft',
  moonshotai: 'Moonshot',
  'moonshot-ai': 'Moonshot',
  'z-ai': 'Z.ai',
  bytedance: 'ByteDance',
  'bytedance-seed': 'ByteDance Seed',
  baidu: 'Baidu',
  minimax: 'MiniMax',
  tencent: 'Tencent',
  xiaomi: 'Xiaomi',
  'ibm-granite': 'IBM',
  'aion-labs': 'Aion Labs',
  thinkingmachines: 'Thinking Machines',
  inclusionai: 'InclusionAI',
  'particle-ai': 'Particle AI',
  'prism-ml': 'PrismML',
  ricursiveai: 'Ricursive',
  radixark: 'RadixArk',
  scaledown: 'ScaleDown',
  'inference-net': 'Inference.net',
  nousresearch: 'Nous Research',
  liquid: 'Liquid AI',
  rekaai: 'Reka',
  sakana: 'Sakana AI',
  stepfun: 'StepFun',
  upstage: 'Upstage',
  tngtech: 'TNG',
  typesafe: 'TypeSafe',
  sao10k: 'Sao10K',
  thedrummer: 'TheDrummer',
  cognitivecomputations: 'Cognitive Computations',
  thudm: 'THUDM',
};

/** models.dev 的 provider 名，用来补 VENDOR_LABELS 没收录的厂商（官方写法，比自己拼更好） */
let mdVendorNames = new Map();

const prettyVendor = (slug) => {
  // OpenRouter 用「~openai」这类前缀表示「该厂商的最新别名」，去掉波浪号再查表
  const key = String(slug || '').replace(/^~+/, '').toLowerCase();
  if (VENDOR_LABELS[key]) return VENDOR_LABELS[key];
  const alias = mdVendorNames.get(key.replace(/[^a-z0-9]+/g, ''));
  if (alias) return alias;
  return key
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

/**
 * 「OpenAI: GPT-5」→ 厂商 OpenAI、名称 GPT-5。
 * 厂商以 id 前缀为准：上游 name 里的前缀并不干净（x-ai 写成 SpaceXSI、
 * moonshotai 写成 MoonshotAI），直接拿来当厂商名会和别处对不上。
 */
const splitVendor = (fullName, id) => {
  const prefix = String(id).split('/')[0];
  const vendor = prettyVendor(prefix || 'Other');
  const match = /^([^:]{1,40}):\s*(.+)$/.exec(fullName ?? '');
  return { vendor, name: match ? match[2].trim() : (fullName || id) };
};

/** 名字归一：忽略大小写、括号里的档位、标点和空格 */
const normName = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, '');


/** 带退避重试的 GET JSON：HuggingFace datasets-server 偶发 502/504，重试几次再判定失败 */
async function getJson(url, { tries = 3, label = '请求', headers = {} } = {}) {
  let last;
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync', ...headers },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      last = error;
      if (attempt === tries) break;
      const wait = attempt * 4000;
      log(`${label} 第 ${attempt} 次失败（${error.message}），${wait / 1000}s 后重试`);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
  throw last;
}

/**
 * 抓 Arena 总榜。只有 overall 分类（约 400 行），分页拉完；
 * 拿不到就返回空表，模型页照常出，不因为一个外部榜单挂掉整站同步。
 */
async function fetchArena(config, label) {
  const rows = [];
  const BASE = arenaUrl(config);
  try {
    for (let offset = 0; offset < 1200; offset += ARENA_PAGE) {
      const payload = await getJson(`${BASE}&offset=${offset}&length=${ARENA_PAGE}`, {
        tries: 4,
        label: `Arena ${label}（offset ${offset}）`,
      });
      const batch = Array.isArray(payload?.rows) ? payload.rows.map((item) => item.row) : [];
      rows.push(...batch);
      if (!batch.length || offset + ARENA_PAGE >= (payload?.num_rows_total ?? 0)) break;
    }
  } catch (error) {
    log(`Arena ${label} 抓取失败，跳过：${error.message}`);
    return new Map();
  }

  /** 同名不同档（High/Max）保留分最高的一条，页面上标注「同系列取最高」 */
  const map = new Map();
  for (const row of rows) {
    const rating = Number(row?.rating);
    if (!Number.isFinite(rating)) continue;
    const key = normName(row.model_name);
    if (!key) continue;
    const prev = map.get(key);
    const next = {
      rating: Math.round(rating * 10) / 10,
      rank: Number.isFinite(Number(row.rank)) ? Number(row.rank) : null,
      votes: Number.isFinite(Number(row.vote_count)) ? Math.round(Number(row.vote_count)) : null,
      name: row.model_name,
    };
    if (!prev || next.rating > prev.rating) map.set(key, next);
  }
  log(`Arena ${label} 榜 ${rows.length} 行，去重后 ${map.size} 个模型`);
  return map;
}

/** id 归一：取最后一段，去掉 :batch / :free 这类后缀，再走同一套归一 */
const normId = (id) =>
  normName(
    String(id ?? '')
      .split('/')
      .pop()
      .replace(/:[a-z0-9-]+$/i, '')
      .replace(/-(thinking|instruct|chat|preview|latest|beta|exp)$/i, ''),
  );

/**
 * models.dev（MIT）：327 个 provider、近万个模型条目，带 canonical_model_id、release_date、
 * last_updated。这里当成「元数据底座」用：给 OpenRouter 的模型挂真实发布日，
 * 顺带补一些 OpenRouter 没写全的厂商官方名。拿不到就整体跳过，只用 OpenRouter 的时间。
 */
async function fetchModelsDev() {
  const byId = new Map();
  try {
    const res = await fetch(MODELS_DEV, {
      headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    let entries = 0;
    for (const [providerId, provider] of Object.entries(payload ?? {})) {
      if (provider?.name) mdVendorNames.set(providerId.replace(/[^a-z0-9]+/g, ''), provider.name);
      for (const [modelId, model] of Object.entries(provider?.models ?? {})) {
        const key = String(model?.canonical_model_id || modelId).toLowerCase();
        if (byId.has(key)) continue;
        byId.set(key, model);
        entries += 1;
      }
    }
    log(`models.dev ${Object.keys(payload ?? {}).length} 个 provider，${entries} 个条目`);
  } catch (error) {
    log(`models.dev 抓取失败，跳过发布日：${error.message}`);
    return new Map();
  }
  return byId;
}

/** 极简 CSV 解析：处理双引号包裹与转义引号，够读 Epoch 的表头 */
/**
 * 近 7 天全平台用量。取的是聚合统计，不是调用者自己账户的用量：
 * key 只用来过身份校验，这个端点不产生推理、不扣额度（credit limit = 0 照样能用）。
 * other 行是「top 50 之外」的汇总，不能算到某个模型头上，直接丢掉。
 */
async function fetchUsage() {
  const key = process.env.OPENROUTER_KEY;
  if (!key) {
    log('未配置 OPENROUTER_KEY，用量列留空');
    return null;
  }
  const day = 24 * 60 * 60 * 1000;
  const end = new Date(new Date().setUTCHours(0, 0, 0, 0) - day);
  const start = new Date(end.getTime() - (USAGE_DAYS - 1) * day);
  const iso = (d) => d.toISOString().slice(0, 10);
  const url = `${DATA_API}?start_date=${iso(start)}&end_date=${iso(end)}`;
  const res = await fetch(url, {
    headers: {
      accept: 'application/json',
      authorization: `Bearer ${key}`,
      'user-agent': 'toolstore-models-sync',
    },
  });
  if (!res.ok) throw new Error(`Data API HTTP ${res.status}`);
  const payload = await res.json();
  const rows = Array.isArray(payload?.data) ? payload.data : [];
  const totals = new Map();
  for (const row of rows) {
    const slug = row?.model_permaslug;
    const tokens = Number(row?.total_tokens);
    if (!slug || slug === 'other' || !Number.isFinite(tokens) || tokens <= 0) continue;
    totals.set(slug, (totals.get(slug) ?? 0) + tokens);
  }
  log(`用量 ${rows.length} 行，覆盖 ${totals.size} 个模型（${iso(start)} ~ ${iso(end)}）`);
  return { totals, from: iso(start), to: iso(end) };
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch !== '\r') field += ch;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/**
 * Epoch AI 的 Epoch Capabilities Index（ECI）：他们按多个硬基准拟合出的单一能力刻度，
 * CC BY 4.0，允许再分发，只需署名。这里只做「名字对齐」，不自己加权、不插值。
 * 用 zip 里的 epoch_capabilities_index/eci_scores.csv，解压交给系统 unzip（Actions 的 ubuntu 自带）。
 */
async function fetchEpoch() {
  const map = new Map();
  let dir = '';
  try {
    const res = await fetch(EPOCH_ZIP, {
      headers: { accept: 'application/zip', 'user-agent': 'toolstore-models-sync' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    dir = await mkdtemp(path.join(os.tmpdir(), 'epoch-'));
    const zipPath = path.join(dir, 'benchmark_data.zip');
    await writeFile(zipPath, buffer);
    const csv = execFileSync('unzip', ['-p', zipPath, 'epoch_capabilities_index/eci_scores.csv'], {
      maxBuffer: 32 * 1024 * 1024,
      encoding: 'utf8',
    });
    const [head, ...body] = parseCsv(csv);
    const col = (name) => head.indexOf(name);
    const iModel = col('Model');
    const iDisplay = col('Display name');
    const iEci = col('eci');
    const iDate = col('date');
    const iOrg = col('Organization');
    if (iModel < 0 || iEci < 0) throw new Error('表头不认识');

    for (const cells of body) {
      const value = Number(cells[iEci]);
      if (!Number.isFinite(value)) continue;
      const entry = {
        value: Math.round(value * 10) / 10,
        org: cells[iOrg] || null,
        date: cells[iDate] || null,
      };
      for (const key of [normName(cells[iModel]), normName(cells[iDisplay])]) {
        if (key && !map.has(key)) map.set(key, entry);
      }
    }
    log(`Epoch ECI ${body.length} 行，去重后 ${map.size} 个名字`);
  } catch (error) {
    // 外部源挂了不影响整站：这一列留空即可
    log(`Epoch 抓取失败，跳过能力分：${error.message}`);
    return new Map();
  } finally {
    if (dir) await rm(dir, { recursive: true, force: true });
  }
  return map;
}

/** 上一轮快照：某个榜临时 500 时沿用旧值，避免整列被洗成空 */
async function readPrev() {
  try {
    const text = await readFile(OUT, 'utf8');
    const prev = JSON.parse(text);
    return Array.isArray(prev?.models) ? new Map(prev.models.map((m) => [m.id, m])) : new Map();
  } catch {
    return new Map();
  }
}

async function main() {
  const res = await fetch(API, {
    headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const payload = await res.json();
  const raw = Array.isArray(payload?.data) ? payload.data : [];
  log(`上游返回 ${raw.length} 个模型`);

  let arena = await fetchArena(ARENA_BOARDS.arena, '总榜');
  if (arena.size === 0) {
    // HF datasets-server 的 504 大多是几十秒的抖动，等一轮再试，别直接判死
    log('Arena 总榜为空，30s 后重试一次');
    await new Promise((resolve) => setTimeout(resolve, 30000));
    arena = await fetchArena(ARENA_BOARDS.arena, '总榜');
  }
  const webdev = await fetchArena(ARENA_BOARDS.webdev, '前端');
  const vision = await fetchArena(ARENA_BOARDS.vision, '看图');
  const epoch = await fetchEpoch();
  const md = await fetchModelsDev();
  const prev = await readPrev();
  // 用量抓不到只跳过这一列，不拖垮整轮同步
  let usage = null;
  try {
    usage = await fetchUsage();
  } catch (error) {
    log(`用量列跳过：${error.message}`);
  }

  const models = raw
    .filter((item) => item?.id && item?.name)
    .map((item) => {
      const { vendor, name } = splitVendor(item.name, item.id);
      const pricing = item.pricing ?? {};
      const inputs = item.architecture?.input_modalities ?? [];
      // 文本是所有模型的底座，放第一位；其余按 图像 > 视频 > 音频 > 文件 排，前三个才有位置
      const ORDER = ['image', 'file', 'video', 'audio'];
      const ordered = ['text', ...inputs.filter((m) => m !== 'text').sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))];
      return {
        id: item.id,
        _canonical: item.canonical_slug ?? item.id,
        name,
        vendor,
        context: item.context_length ?? 0,
        priceIn: perMillion(pricing.prompt),
        priceOut: perMillion(pricing.completion),
        openWeight: Boolean(item.is_open_weight),
        modalities: ordered,
        created: item.created ?? 0,
        // 总榜彻底抓不到（外部源挂了）就沿用上一轮评分，别把列洗成 null
        arena: arena.size ? (arena.get(normName(name)) ?? null) : (prev.get(item.id)?.arena ?? null),
        // 榜单临时 500 时（抓回来 0 行）沿上一轮的值，别把整列洗空
        webdev: webdev.size ? (webdev.get(normName(name))?.rating ?? null) : (prev.get(item.id)?.webdev ?? null),
        vision: vision.size ? (vision.get(normName(name))?.rating ?? null) : (prev.get(item.id)?.vision ?? null),
        eci: epoch.get(normName(name)) ?? epoch.get(normId(item.id)) ?? null,
        released: md.get(item.id.toLowerCase())?.release_date ?? md.get(item.id.split(':')[0].toLowerCase())?.release_date ?? null,
        // 目录里的 id 是简称，Data API 用的是带日期的规范 slug（canonical_slug），
        // 所以先按 canonical 对，再退回去掉 ~ 前缀和 :变体 的写法
        usage: usage
          ? (usage.totals.get(item.canonical_slug) ??
            usage.totals.get((item.canonical_slug ?? '').replace(/^~/, '')) ??
            usage.totals.get((item.id ?? '').replace(/^~/, '').split(':')[0]) ??
            usage.totals.get(item.id) ??
            null)
          : null,
      };
    })
    .filter((item) => item.context > 0)
    .sort((a, b) => b.context - a.context || a.name.localeCompare(b.name));

  // 总榜挂了不阻断整轮同步：arena 列已回落到上一轮的值，其余字段照常更新。
  // 首次跑（没有上一轮数据）才会真的空，这时也只在日志里报警。
  if (arena.size === 0) {
    const carried = models.filter((m) => m.arena).length;
    log(
      carried > 0
        ? `Arena 总榜本轮抓取失败，${carried} 个模型沿用上一轮评分继续写入`
        : 'Arena 总榜本轮抓取失败，且没有历史评分可沿用，评分列将为空',
    );
  }

  if (models.length < MIN_MODELS) {
    throw new Error(`模型数 ${models.length} 低于阈值 ${MIN_MODELS}，放弃写入，避免坏数据覆盖`);
  }

  // 同一底模的 batch / TEE / :free 变体会共享同一份用量，
  // 只留 id 最短的那条（通常就是底模本身），其余置空，免得一个模型霸占前几名
  if (usage) {
    const owner = new Map();
    for (const m of models) {
      if (!m.usage) continue;
      const key = m._canonical ?? m.id;
      const cur = owner.get(key);
      if (!cur || m.id.length < cur.id.length) owner.set(key, m);
    }
    for (const m of models) {
      if (!m.usage) continue;
      const key = m._canonical ?? m.id;
      if (owner.get(key) !== m) m.usage = null;
    }
  }
  // 临时字段不带进 JSON
  for (const m of models) delete m._canonical;

  const vendors = [...new Set(models.map((m) => m.vendor))].sort((a, b) => a.localeCompare(b));
  const output = {
    meta: {
      generatedAt: new Date().toISOString(),
      source: 'OpenRouter /api/v1/models',
      sourceUrl: 'https://openrouter.ai/models',
      count: models.length,
      vendors: vendors.length,
      scored: models.filter((m) => m.arena).length,
      arena: {
        source: 'LMArena text (overall)',
        sourceUrl: 'https://lmarena.ai/leaderboard',
        matched: models.filter((m) => m.arena).length,
        webdev: models.filter((m) => m.webdev).length,
        vision: models.filter((m) => m.vision).length,
      },
      modelsdev: {
        source: 'models.dev',
        sourceUrl: 'https://models.dev',
        license: 'MIT',
        matched: models.filter((m) => m.released).length,
      },
      usage: usage
        ? {
            source: 'OpenRouter Data API',
            sourceUrl: 'https://openrouter.ai/rankings',
            license: 'CC BY 4.0',
            window: `${usage.from} ~ ${usage.to}`,
            matched: models.filter((m) => m.usage).length,
          }
        : null,
      epoch: {
        source: 'Epoch AI Capabilities Index',
        sourceUrl: 'https://epoch.ai/benchmarks',
        license: 'CC BY 4.0',
        matched: models.filter((m) => m.eci).length,
      },
      note: '价格单位为美元 / 百万 token，数据来自 OpenRouter 公开目录；评分来自 LMArena 人类偏好对战，同系列多档位取最高分，仅作参考。',
    },
    vendors,
    models,
  };

  // 用量对不上的时候要能查：把两侧的 slug 各打几个样本出来
  if (usage) {
    const slugs = [...usage.totals.keys()];
    const canon = models.map((m) => m.id).slice(0, 4);
    log(`用量 slug 样本：${slugs.slice(0, 4).join(' | ')}`);
    log(`目录 id 样本：${canon.join(' | ')}`);
    log(`用量命中 ${models.filter((m) => m.usage).length} / ${usage.totals.size}`);
  }
  if (!webdev.size || !vision.size) {
    log(`榜单兜底：${!webdev.size ? 'webdev ' : ''}${!vision.size ? 'vision ' : ''}本轮缺失，沿用上一轮快照`);
  }
  log(`保留 ${models.length} 个模型，${vendors.length} 个厂商，最大上下文 ${models[0].context}`);
  if (dry) {
    log('dry run，不写文件');
    return;
  }
  await writeFile(OUT, `${JSON.stringify(output)}\n`, 'utf8');
  log(`已写入 ${path.relative(ROOT, OUT)}`);
}

main().catch((error) => {
  console.error('[models] 同步失败：', error.message);
  process.exit(1);
});
