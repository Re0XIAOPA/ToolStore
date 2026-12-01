import type { Airport } from '../types';

const huaxia: Airport = {
  slug: 'huaxia',
  name: '华夏联盟 Accelerate',
  tagline: '免费加速服务',
  description: [
    '免费加速服务，需在官方频道或群组获取优惠码。适合临时访问与轻度使用。',
  ],
  mark: { text: '华', from: '#ff512f', to: '#dd2476' },
  category: 'free',
  lines: [],
  tags: ['免费', '需优惠码'],
  site: 'https://www.huaxia.cyou/#/register?code=R57K9WFf',
  nodes: [{ code: 'HK', region: '香港', route: '共享直连', multiplier: '1x' }],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: '免费套餐',
      traffic: '以官网公告为准',
      billing: ['一次性'],
      speed: '共享带宽',
      devices: '1 台',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2025-09-11',
};

export default huaxia;
