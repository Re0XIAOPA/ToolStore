import type { Airport } from '../types';

const yunan: Airport = {
  slug: 'yunan',
  name: '云安云',
  tagline: '便宜稳定，仅月付，有优惠',
  description: [
    '便宜、稳定、快速，仅支持月付，经常有优惠活动。节点以公网中转为主。适合按月尝鲜。',
  ],
  logo: '/images/airports/yunan.png',
  mark: { text: '云', from: '#4facfe', to: '#00f2fe' },
  category: 'paid',
  lines: ['relay'],
  tags: ['稳定', '高速', '性价比', '月付'],
  site: 'https://yay520.com/login?code=QqGbRwUf',
  nodes: [
    { code: 'HK', region: '香港', route: '中转', multiplier: '1x' },
    { code: 'JP', region: '日本', route: '中转', multiplier: '1x' },
    { code: 'US', region: '美国', route: '中转', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: '月付基础',
      traffic: '150 GB / 月',
      billing: ['月付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: '月付进阶',
      traffic: '400 GB / 月',
      billing: ['月付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/yunan-plan.png', alt: '云安云套餐截图' },
  ],
  reports: [],
  updated: '2025-06-08',
};

export default yunan;
