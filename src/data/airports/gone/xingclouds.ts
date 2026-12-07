import type { Airport } from '../../types';

const xingclouds: Airport = {
  slug: 'xingclouds',
  name: '星舰云',
  tagline: '超便宜、节点多、倍率适中',
  description: [
    '超便宜、稳定、快速、节点多，节点倍率在 1.5x — 5x 之间。适合预算有限、需要备用线路的用户。',
  ],
  logo: '/images/airports/xingclouds.jpg',
  mark: { text: '星', from: '#0b3d91', to: '#1e88e5' },
  category: 'paid',
  lines: ['direct'],
  tags: ['稳定', '高速', '性价比', '节点多'],
  site: 'https://xingclouds.xyz/#/register?code=L3DcR9kF',
  nodes: [
    { code: 'HK', region: '香港', route: '直连', multiplier: '1.5x' },
    { code: 'JP', region: '日本', route: '直连', multiplier: '1.5x' },
    { code: 'US', region: '美国', route: '直连', multiplier: '3x' },
    { code: 'GB', region: '英国', route: '直连', multiplier: '5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: '轻量',
      traffic: '100 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: '标准',
      traffic: '300 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/xingclouds-plan.png', alt: '星舰云套餐截图' },
  ],
  reports: [],
  archivedAt: '2026-12-04',
  goneNote: '2026-12-04 检查时发现已停止运营，官网与订阅失效，全部节点下线。',
  updated: '2025-09-26',
};

export default xingclouds;
