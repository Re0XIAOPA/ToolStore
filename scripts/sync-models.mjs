#!/usr/bin/env node
/**
 * 模型榜数据同步（OpenRouter 公开模型目录）
 *
 * 为什么用 OpenRouter：它把各家模型的上下文长度、输入/输出价格、模态、是否开源权重
 * 统一成一份免鉴权的 JSON，结构稳定、许可干净，适合在构建期抓取。
 *
 * 不做的事：
 * - 不编造「综合评分」。不同维度量纲不同，硬算平均分只会得到一个没人信的排名，
 *   页面按维度单独排序，谁排第一取决于你选哪一列。
 * - 不抓 Arena 分数。社区快照接口从 2026-11 起返回空数据，等它恢复再接。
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
  'z-ai': 'Z.ai',
  bytedance: 'ByteDance',
  baidu: 'Baidu',
  'thudm': 'THUDM',
};

const prettyVendor = (slug) => {
  const key = String(slug || '').toLowerCase();
  if (VENDOR_LABELS[key]) return VENDOR_LABELS[key];
  return key
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

/** 「OpenAI: GPT-5」→ 厂商 OpenAI、名称 GPT-5；没有前缀时退回 id 的第一段 */
const splitVendor = (fullName, id) => {
  const match = /^([^:]{1,40}):\s*(.+)$/.exec(fullName ?? '');
  if (match) return { vendor: match[1].trim(), name: match[2].trim() };
  const prefix = String(id).split('/')[0];
  return { vendor: prettyVendor(prefix || 'Other'), name: fullName || id };
};

async function main() {
  const res = await fetch(API, {
    headers: { accept: 'application/json', 'user-agent': 'toolstore-models-sync' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const payload = await res.json();
  const raw = Array.isArray(payload?.data) ? payload.data : [];
  log(`上游返回 ${raw.length} 个模型`);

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
      /** Arena Elo 暂缺：上游快照接口从 2026-11 起返回空，恢复后再接 */
      note: '价格单位为美元 / 百万 token，数据来自 OpenRouter 公开目录，仅作参考。',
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
