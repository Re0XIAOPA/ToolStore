import type { Airport } from '../types';

const falco: Airport = {
  slug: 'falco',
  name: '游隼云',
  tagline: '全中转高速线路，年付更划算',
  description: [
    '游隼云主打全中转高速节点与超低延迟，官方标注为三网优化线路中转，节点倍率覆盖 1x — 3x，并提供日本优化线路。',
    '节点覆盖原生 / 双 ISP 的美国、日本、香港、台湾、新加坡等地区，可解锁流媒体与 ChatGPT。三档 VIP 套餐按月计费，年付分别优惠至 ¥90 / ¥130 / ¥230。',
  ],
  mark: { text: 'F', from: '#0f766e', to: '#22c55e' },
  category: 'paid',
  lines: ['relay'],
  deal: true,
  dealNote: '年付 ¥90 起 · 300 GB/月',
  tags: ['全中转', '超低延迟', '年付优惠', '流媒体'],
  site: 'https://falco.falcosafe.top/#/register?code=oeJzJuNh',
  nodes: [
    { region: '全球多地区', route: '中转高速', multiplier: '1x — 3x' },
  ],
  protocols: ['Shadowsocks'],
  plans: [
    {
      name: 'VIP 300GB 轻量使用',
      traffic: '300 GB / 月',
      price: '¥ 9 / 月 · 年付 ¥ 90',
      billing: ['月付', '年付'],
      speed: '超低延迟',
    },
    {
      name: 'VIP 1 600GB 套餐',
      traffic: '600 GB / 月',
      price: '¥ 13 / 月 · 年付 ¥ 130',
      billing: ['月付', '年付'],
      speed: '超低延迟',
      recommended: true,
    },
    {
      name: 'VIP 2 1000GB 套餐',
      traffic: '1000 GB / 月',
      price: '¥ 23 / 月 · 年付 ¥ 230',
      billing: ['月付', '年付'],
      speed: '超低延迟',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default falco;
