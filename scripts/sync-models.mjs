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
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'data', 'models.json');
const API = process.env.MODELS_API || 'https://openrouter.ai/api/v1/models';
const MIN_MODELS = 50;
const ARENA_API =
  'https://datasets-server.huggingface.co/filter?dataset=lmarena-ai%2Fleaderboard-dataset&config=text&split=latest&where=%22category%22%3D%27overall%27';
const ARENA_PAGE = 100;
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

const prettyVendor = (slug) => {
  // OpenRouter 用「~openai」这类前缀表示「该厂商的最新别名」，去掉波浪号再查表
  const key = String(slug || '').replace(/^~+/, '').toLowerCase();
  if (VENDOR_LABELS[key]) return VENDOR_LABELS[key];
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

/**
 * 抓 Arena 总榜。只有 overall 分类（约 400 行），分页拉完；
 * 拿不到就返回空表，模型页照常出，不因为一个外部榜单挂掉整站同步。
 */
async function fetchArena() {
  const rows = [];
  try {
    for (let offset = 0; offset < 1200; offset += ARENA_PAGE) {
      const res = await fetch(`${ARENA_API}&offset=${offset}&length=${ARENA_PAGE}`, {
        headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      const batch = Array.isArray(payload?.rows) ? payload.rows.map((item) => item.row) : [];
      rows.push(...batch);
      if (!batch.length || offset + ARENA_PAGE >= (payload?.num_rows_total ?? 0)) break;
    }
  } catch (error) {
    log(`Arena 抓取失败，跳过评分：${error.message}`);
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
  log(`Arena 总榜 ${rows.length} 行，去重后 ${map.size} 个模型`);
  return map;
}

async function main() {
  const res = await fetch(API, {
    headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const payload = await res.json();
  const raw = Array.isArray(payload?.data) ? payload.data : [];
  log(`上游返回 ${raw.length} 个模型`);

  const arena = await fetchArena();

  const models = raw
    .filter((item) => item?.id && item?.name)
    .map((item) => {
      const { vendor, name } = splitVendor(item.name, item.id);
      const pricing = item.pricing ?? {};
      const inputs = item.architecture?.input_modalities ?? [];
      return {
        id: item.id,
        name,
        vendor,
        context: item.context_length ?? 0,
        priceIn: perMillion(pricing.prompt),
        priceOut: perMillion(pricing.completion),
        openWeight: Boolean(item.is_open_weight),
        modalities: inputs.filter((m) => m !== 'text'),
        created: item.created ?? 0,
        arena: arena.get(normName(name)) ?? null,
      };
    })
    .filter((item) => item.context > 0)
    .sort((a, b) => b.context - a.context || a.name.localeCompare(b.name));

  if (models.length < MIN_MODELS) {
    throw new Error(`模型数 ${models.length} 低于阈值 ${MIN_MODELS}，放弃写入，避免坏数据覆盖`);
  }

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
      },
      note: '价格单位为美元 / 百万 token，数据来自 OpenRouter 公开目录；评分来自 LMArena 人类偏好对战，同系列多档位取最高分，仅作参考。',
    },
    vendors,
    models,
  };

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
