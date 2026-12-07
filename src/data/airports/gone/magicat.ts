import type { Airport } from '../../types';

const magicat: Airport = {
  slug: 'magicat',
  name: '魔法喵 MAGICAT',
  tagline: '4K / 8K 无压力，全部节点 1x',
  description: [
    '4K、8K 无压力，速度快、节点多，所有节点均为 1x 倍率，适合重度流媒体用户。',
    '全部节点为全中转加密，官方注明非直连机场，晚高峰表现稳定。',
  ],
  logo: '/images/airports/MAGICAT.png',
  mark: { text: '喵', from: '#a18cd1', to: '#fbc2eb' },
  category: 'paid',
  lines: ['relay'],
  tags: ['稳定', '高速', '性价比', '4K'],
  site: 'https://magicat.click/register?code=jVzrdmom',
  nodes: [
    { code: 'HK', region: '香港', route: '中转', multiplier: '1x' },
    { code: 'JP', region: '日本', route: '中转', multiplier: '1x' },
    { code: 'TW', region: '台湾', route: '中转', multiplier: '1x' },
    { code: 'US', region: '美国', route: '中转', multiplier: '1x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: '轻量',
      traffic: '150 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '3 台',
    },
    {
      name: '标准',
      traffic: '400 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '1 Gbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/magicat-plan.png', alt: '魔法喵套餐截图' },
  ],
  reports: [],
  archivedAt: '2026-12-04',
  goneNote: '2026-12-04 检查时发现已停止运营，官网关闭，订阅与套餐全部失效。',
  updated: '2025-10-21',
};

export default magicat;
