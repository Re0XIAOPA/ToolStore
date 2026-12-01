import type { Airport } from '../types';

const kitty: Airport = {
  slug: 'kitty',
  name: 'kitty',
  tagline: 'Air / Standard / Premium 三档',
  description: [
    'kitty 提供 Air、Standard、Premium 三档套餐：Air 128G，年付 ¥24、两年 ¥36；Standard 512G，季付 ¥15、年付 ¥50；Premium 1TB，月付 ¥9、年付 ¥90。',
    '套餐结构简单，适合按流量需求直接选择，长期使用优先年付。',
  ],
  logo: '/images/airports/kitty.png',
  mark: { text: 'K', from: '#ec4899', to: '#8b5cf6' },
  category: 'paid',
  lines: ['relay'],
  tags: ['低价', '套餐简单', '年付'],
  site: 'https://kitty.fo/register?invite=QY876M9I',
  nodes: [
    { region: '全球多地区', route: '中转', multiplier: '1x' },
  ],
  protocols: ['Shadowsocks'],
  plans: [
    {
      name: 'Air',
      traffic: '128 GB',
      price: '¥ 24 / 年 · ¥ 36 / 两年',
      billing: ['年付', '两年付'],
    },
    {
      name: 'Standard',
      traffic: '512 GB',
      price: '¥ 15 / 季 · ¥ 50 / 年',
      billing: ['季付', '年付'],
      recommended: true,
    },
    {
      name: 'Premium',
      traffic: '1 TB',
      price: '¥ 9 / 月 · ¥ 90 / 年',
      billing: ['月付', '年付'],
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-11-30',
};

export default kitty;
