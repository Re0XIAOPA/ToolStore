// 一次性补丁脚本：新增杏花云（用完删除）
import fs from 'node:fs';

const log = [];
function edit(file, fn) {
  const before = fs.readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) { log.push(`SKIP ${file}`); return; }
  fs.writeFileSync(file, after);
  log.push(`OK   ${file}`);
}
function must(hay, needle, label) {
  if (!hay.includes(needle)) throw new Error(`anchor missing: ${label}`);
}

// 1) 新增数据文件
const xh = String.raw`import type { Airport } from '../types';

const xinghuayun: Airport = {
  slug: 'xinghuayun',
  name: '杏花云',
  tagline: '年付 ¥12 起的低价机场，主打不限速与 AI 解锁',
  description: [
    '杏花云走稳定线路，官方称不限速、24H 流畅，支持主流 AI 与流媒体服务，邀请好友可得 40% 循环返利。全系按周期售卖：轻量 200G 月付 ¥3、标准 500G 月付 ¥6、专业 1000G 月付 ¥10，年付折合月价最划算。',
    '另有「年付-50G」「年付-100G」两个入口套餐，按年售卖（¥12 / ¥24），以及 365 天 1000G 一次性流量包 ¥20。年付类设备数 2–3 台，月付档 2–5 台；官方只提供知识库与 24H 响应，没有技术售后。',
  ],
  logo: '/images/airports/xinghuayun.png',
  mark: { text: '杏', from: '#f97316', to: '#0f766e' },
  category: 'paid',
  deal: true,
  dealNote: '年付 ¥12 · 50G/月（折合 ¥1/月）',
  tags: ['低价年付', '不限速', '流媒体解锁', 'ChatGPT 解锁'],
  site: 'https://dl.xinghuajichang.com/#/register?code=1QtpBwmj',
  plans: [
    {
      name: '年付-50G',
      traffic: '50 GB / 月（一年）',
      price: '年付 ¥12 · 两年付 ¥24',
      billing: ['年付', '两年付'],
      devices: '2 台',
    },
    {
      name: '年付-100G',
      traffic: '100 GB / 月（一年）',
      price: '年付 ¥24 · 两年付 ¥48 · 三年付 ¥70',
      billing: ['年付', '两年付', '三年付'],
      devices: '3 台',
    },
    {
      name: '轻量版 200G',
      traffic: '200 GB / 月',
      price: '月付 ¥3 · 季付 ¥9 · 半年付 ¥18 · 年付 ¥36 · 两年付 ¥72 · 三年付 ¥108',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '2 台',
    },
    {
      name: '标准版 500G',
      traffic: '500 GB / 月',
      price: '月付 ¥6 · 季付 ¥18 · 半年付 ¥36 · 年付 ¥72 · 两年付 ¥144 · 三年付 ¥216',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '3 台',
      recommended: true,
    },
    {
      name: '专业版 1000G',
      traffic: '1000 GB / 月',
      price: '月付 ¥10 · 季付 ¥30 · 半年付 ¥60 · 年付 ¥90 · 两年付 ¥180 · 三年付 ¥248',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
    },
    {
      name: '365 天 1000G',
      traffic: '1000 GB（365 天有效）',
      price: '¥20 / 一次性',
      billing: ['一次性'],
      devices: '3 台',
    },
  ],
  updated: '2026-12-05',
};

export default xinghuayun;
`;
fs.writeFileSync('src/data/airports/xinghuayun.ts', xh);
log.push('OK   src/data/airports/xinghuayun.ts');

// 2) index.ts 收录
edit('src/data/airports/index.ts', (s) => {
  if (s.includes("from './xinghuayun'")) return s;
  must(s, "import sailing from './sailing';", 'import sailing');
  s = s.replace("import sailing from './sailing';", "import sailing from './sailing';\nimport xinghuayun from './xinghuayun';");
  must(s, '  sailing,', 'list sailing');
  s = s.replace('  sailing,', '  sailing,\n  xinghuayun,');
  return s;
});

// 3) changelog
edit('src/data/changelog.ts', (s) => {
  if (s.includes('新增杏花云（特惠年付）')) return s;
  must(s, 'export const changelog: ChangelogEntry[] = [\n', 'changelog head');
  const entry = `  {
    date: '2026-12-05',
    title: '新增杏花云（特惠年付）',
    tags: ['机场'],
    items: [
      '新增杏花云：年付 ¥12 起、50G/月的低价机场，另有 100G、200G、500G、1000G 各档与 365 天 1000G 一次性包（¥20）。',
      '已开「特惠年付」标签，依据是 50G 年付 ¥12（折合 ¥1/月）；线路类型官网未标注，暂归入「全部」，不挂专线/中转/直连筛选。',
      '补上官方杏花图标（512px PNG），mark 色块保留作兜底。',
    ],
  },
`;
  return s.replace('export const changelog: ChangelogEntry[] = [\n', 'export const changelog: ChangelogEntry[] = [\n' + entry);
});

console.log(log.join('\n'));
