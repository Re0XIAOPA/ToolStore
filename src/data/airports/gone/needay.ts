import type { Airport } from '../../types';

const needay: Airport = {
  slug: 'needay',
  name: 'Needay',
  tagline: '超便宜、节点多、倍率适中',
  description: [
    '超便宜、稳定、快速、节点多，节点倍率适中。适合预算有限但需要较多地区选择的用户。',
  ],
  logo: '/images/airports/NeedayCloud.jpg',
  mark: { text: 'N', from: '#43e97b', to: '#38f9d7' },
  category: 'paid',
  lines: ['direct'],
  tags: ['稳定', '高速', '性价比', '节点多'],
  site: 'https://needaycloud.xyz/#/register?code=dWkLWMTf',
  nodes: [
    { code: 'HK', region: '香港', route: '直连', multiplier: '1x' },
    { code: 'JP', region: '日本', route: '直连', multiplier: '1x' },
    { code: 'SG', region: '新加坡', route: '直连', multiplier: '1x' },
    { code: 'US', region: '美国', route: '直连', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],
  plans: [
    {
      name: 'Mini',
      traffic: '100 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: 'Standard',
      traffic: '300 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/needay-plan.png', alt: 'Needay 套餐长图' },
  ],
  reports: [],
  archivedAt: '2026-12-04',
  goneNote: '2026-12-04 检查时发现已停止运营，官网失联，订阅无法更新，客服不再回复。',
  updated: '2025-11-14',
};

export default needay;
