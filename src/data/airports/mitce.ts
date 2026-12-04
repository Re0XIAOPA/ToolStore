import type { Airport } from '../types';

const mitce: Airport = {
  slug: 'mitce',
  name: 'Mitce',
  tagline: '超便宜，全球网站排名约 17 万',
  description: [
    '超便宜，全球网站排行约 17 万位，整体比较稳定。节点以直连为主，覆盖常用地区。',
    '适合作为低成本日常机场，或与主力机场搭配使用。',
  ],
  logo: '/images/airports/Mitce.png',
  mark: { text: 'M', from: '#667eea', to: '#764ba2' },
  category: 'paid',
  lines: ['direct'],
  tags: ['稳定', '高速', '性价比', '便宜'],
  site: 'https://mitce.net/aff.php?aff=3878',
  promos: [
    { name: '普通套餐优惠码', code: 'like20', note: '基础套餐通用' },
    // end 写 9999-12-31 表示无限期，页面显示「无限期」
    { name: '优化线路优惠码', code: 'SAKURA2026', note: '优化线路通用', end: '9999-12-31' },
  ],
  channel: 'https://t.me/mitce',
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: 'Starter',
      traffic: '100 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: 'Value',
      traffic: '300 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/mitce-1.png', alt: 'Mitce 套餐页截图' },
    { src: '/images/airports-imgs/mitce-2.png', alt: 'Mitce 套餐与节点说明' },
  ],
  reports: [],
  updated: '2025-08-03',
};

export default mitce;
