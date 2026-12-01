import type { Airport } from '../types';

const ronancat: Airport = {
  slug: 'ronancat',
  name: 'Ronancat',
  tagline: '按 FIRE / WATER 等场景分类',
  description: [
    'Ronancat 的套餐按 FIRE、WATER、家宽、公益、账号、其他六类场景划分。当前页面为 demo 数据，档位、流量与价格先按占位值展示，后续手动补全。',
    'FIRE 与 WATER 偏日常使用，家宽面向大流量，公益为免费 / 低成本线路，账号与其他用于补充细分需求。',
  ],
  logo: '/images/airports/ronancat.png',
  mark: { text: 'R', from: '#f59e0b', to: '#ef4444' },
  category: 'paid',
  lines: ['relay'],
  tags: ['分类套餐', '家宽', '公益', 'Demo 数据'],
  site: 'https://ronancat.com/r/toolstore',
  nodes: [
    { region: '全球多地区', route: '中转', multiplier: '1x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: 'FIRE',
      traffic: '100 GB / 月',
      price: '¥ 15 / 月（示例）',
      billing: ['月付'],
      speed: '500 Mbps',
      devices: '3 台',
    },
    {
      name: 'WATER',
      traffic: '300 GB / 月',
      price: '¥ 29 / 月（示例）',
      billing: ['月付'],
      speed: '1 Gbps',
      devices: '5 台',
      recommended: true,
    },
    {
      name: '家宽',
      traffic: '500 GB / 月',
      price: '¥ 49 / 月（示例）',
      billing: ['月付'],
      speed: '1 Gbps',
      devices: '6 台',
    },
    {
      name: '公益',
      traffic: '20 GB / 月',
      price: '¥ 0（示例）',
      billing: ['一次性'],
      speed: '共享带宽',
      devices: '1 台',
    },
    {
      name: '账号',
      traffic: '50 GB / 月',
      price: '¥ 8 / 月（示例）',
      billing: ['月付'],
      speed: '300 Mbps',
      devices: '2 台',
    },
    {
      name: '其他',
      traffic: '按量',
      price: '¥ 1 / GB（示例）',
      billing: ['按量'],
      speed: '共享带宽',
      devices: '1 台',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default ronancat;
