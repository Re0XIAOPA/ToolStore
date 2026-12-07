#!/usr/bin/env node
/**
 * 模型榜数据体检：同步完先自查，不合格就别提交。
 *
 * 为什么要单独一步：sync-models 只保证「抓到了东西」，但不保证「抓全了」。
 * 某个外部源半挂（比如 Epoch 换成了一份只有 20 行的表）时，脚本会照常写出文件，
 * 页面上就是大面积「—」。这里用下限卡住，宁可这一轮不更新，也不把残数据推上线。
 *
 * 用法：node scripts/check-models.mjs
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'src', 'data', 'models.json');

/** 各维度的最低覆盖量：低于这个数就认为外部源出了问题（当前实测值都远高于它） */
const MIN = {
  count: 300,
  vendors: 40,
  scored: 150,
  eci: 150,
  released: 220,
};

/** 价格上限：OpenRouter 里最贵的模型每百万 token 也就几百美元，超过 1000 基本是解析错了 */
const MAX_PRICE = 1000;

const board = JSON.parse(await readFile(FILE, 'utf8'));
const { meta, models } = board;

const problems = [];
const report = (label, value, min) => {
  const ok = value >= min;
  console.log(`[check] ${label.padEnd(22)} ${String(value).padStart(6)}  (下限 ${min}) ${ok ? 'OK' : 'FAIL'}`);
  if (!ok) problems.push(`${label}=${value} < ${min}`);
};

report('模型数', models.length, MIN.count);
report('厂商数', meta.vendors, MIN.vendors);
report('有 LMArena 评分', meta.scored, MIN.scored);
report('有 Epoch 能力分', meta.epoch?.matched ?? 0, MIN.eci);
report('有发布日', meta.modelsdev?.matched ?? 0, MIN.released);

// 结构性校验：缺 id、缺名、价格离谱、上下文为 0 的都算坏数据
const bad = models.filter(
  (m) => !m.id || !m.name || !m.vendor || m.context <= 0 || m.priceIn > MAX_PRICE || m.priceOut > MAX_PRICE,
);
console.log(`[check] 结构异常行             ${String(bad.length).padStart(6)}  (应为 0)`);
if (bad.length) {
  problems.push(`${bad.length} 行结构异常：${bad.slice(0, 3).map((m) => m.id || '(无 id)').join(', ')}`);
}

if (problems.length) {
  console.error('[check] 数据不合格，本轮不提交：', problems.join('; '));
  process.exit(1);
}
console.log('[check] 通过');
