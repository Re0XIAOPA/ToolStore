// 一次性补丁脚本：新增 Apex Network（用完删除）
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

// 1) 数据文件
const apex = String.raw`import type { Airport } from '../types';

const apex: Airport = {
  slug: 'apex',
  name: 'Apex Network',
  tagline: '五毛节点：六国直连，年付 ¥6 起',
  description: [
    'Apex Network（五毛节点）走美、日、韩、港、新、马六国直连，支持 VLESS Reality 与 Hysteria2，韩国另有 Trojan 节点，官方标称千兆带宽、原生解锁 ChatGPT / YouTube / TikTok / Prime 等流媒体与 AI 服务。',
    '套餐是纯年付制：Nano ¥6/年给 50G/月、2 台设备；Pro ¥19.99/年给 1000G/月、4 台设备、全区六国；Max ¥36/年不限流量、5 台设备。另有 Flex 永久流量包，1 TB 起 ¥12、每加 1 TB 再 ¥12，最高 5 TB，买断不限期、用完为止。',
    '第三方 Impart 单线程测速（2026-12-05，北京联通 2Gbps 后端）：香港 Reality 平均 853 Mbps / 延迟 83ms，新加坡 921 Mbps / 113ms，日本 746 Mbps / 152ms，韩国 Trojan 623 Mbps，美国 Reality 379 Mbps / 235ms，马来 249 Mbps。仅供参考，以你当地实际线路为准。',
  ],
  logo: '/images/airports/apex.png',
  mark: { text: 'AX', from: '#8b5cf6', to: '#5b21b6' },
  category: 'paid',
  lines: ['direct'],
  featured: true,
  deal: true,
  dealNote: '年付 ¥6 · 50G/月（折合 ¥0.50/月）',
  rank: 1,
  tags: ['六国直连', '年付低价', 'VLESS Reality', 'Hysteria2', '流媒体解锁'],
  site: 'https://apexkey.top/register?ref=9R68HUQS',
  channel: 'https://t.me/apexkey_proxy',
  protocols: ['VLESS Reality', 'Hysteria2', 'Trojan'],
  nodes: [
    { code: 'US', region: '美国', route: '电信 / 联通', protocol: 'VLESS Reality / Hysteria2', count: 2 },
    { code: 'JP', region: '日本', route: '移动', protocol: 'VLESS Reality / Hysteria2', count: 2 },
    { code: 'KR', region: '韩国', route: '电信 / 移动', protocol: 'VLESS Reality / Trojan', count: 2 },
    { code: 'HK', region: '香港', route: '三网直连', protocol: 'VLESS Reality / Hysteria2', count: 2 },
    { code: 'SG', region: '新加坡', route: '全网解锁', protocol: 'VLESS Reality / Hysteria2', count: 2 },
    { code: 'MY', region: '马来西亚', route: '三网备用', protocol: 'VLESS Reality / Hysteria2', count: 2 },
  ],
  plans: [
    {
      name: 'Nano',
      traffic: '50 GB / 月',
      price: '年付 ¥6 · 两年付 ¥12',
      billing: ['年付', '两年付'],
      speed: '千兆',
      devices: '2 台',
    },
    {
      name: 'Pro',
      traffic: '1000 GB / 月',
      price: '年付 ¥19.99 · 两年付 ¥39.98',
      billing: ['年付', '两年付'],
      speed: '千兆',
      devices: '4 台',
      recommended: true,
    },
    {
      name: 'Max',
      traffic: '无限流量',
      price: '年付 ¥36 · 两年付 ¥72',
      billing: ['年付', '两年付'],
      speed: '千兆',
      devices: '5 台',
    },
    {
      name: 'Flex 永久包',
      traffic: '1–5 TB（永久，用完为止）',
      price: '1 TB ¥12 · 每加 1 TB +¥12 · 5 TB ¥60',
      billing: ['一次性'],
      speed: '千兆',
      devices: '5 台',
    },
  ],
  gallery: {
    layout: 'row',
    shots: [
      { src: '/images/airports/apex-home.jpg', alt: 'Apex Network 官网首页：五毛节点 · 六国直连 · 年付 ¥6 起' },
    ],
  },
  reports: [
    { src: '/images/airports/apex-speed-1.jpg', alt: 'Impart 单线程测速 2026-12-05 12:50，14 条节点，香港 853 Mbps / 新加坡 921 Mbps' },
    { src: '/images/airports/apex-speed-2.jpg', alt: 'Impart 单线程测速 2026-12-05 02:58，12 条节点，香港 973 Mbps / 新加坡 941 Mbps' },
  ],
  updated: '2026-12-05',
};

export default apex;
`;
fs.writeFileSync('src/data/airports/apex.ts', apex);
log.push('OK   src/data/airports/apex.ts');

// 2) index.ts 收录
edit('src/data/airports/index.ts', (s) => {
  if (s.includes("from './apex'")) return s;
  must(s, "import xinghuayun from './xinghuayun';", 'import xinghuayun');
  s = s.replace("import xinghuayun from './xinghuayun';", "import xinghuayun from './xinghuayun';\nimport apex from './apex';");
  must(s, '  xinghuayun,', 'list xinghuayun');
  s = s.replace('  xinghuayun,', '  xinghuayun,\n  apex,');
  return s;
});

// 3) changelog
edit('src/data/changelog.ts', (s) => {
  if (s.includes('新增 Apex Network')) return s;
  must(s, 'export const changelog: ChangelogEntry[] = [\n', 'changelog head');
  const entry = `  {
    date: '2026-12-05',
    title: '新增 Apex Network（五毛节点 · 特惠年付）',
    tags: ['机场'],
    items: [
      '新增 Apex Network：美日韩港新马六国直连，纯年付制 —— Nano ¥6/年 50G、Pro ¥19.99/年 1000G、Max ¥36/年 不限量，另有 Flex 永久流量包 1TB ¥12 起、最高 5TB。',
      '已开「站长推荐」与「特惠年付」，依据是 Nano 年付 ¥6（折合 ¥0.50/月），排序权重给到第 1。',
      '补上六国节点表（含各地区推荐线路与协议）、官方杏紫吉祥物图标，以及官网首页与两张 Impart 单线程测速报告。',
    ],
  },
`;
  return s.replace('export const changelog: ChangelogEntry[] = [\n', 'export const changelog: ChangelogEntry[] = [\n' + entry);
});

console.log(log.join('\n'));
