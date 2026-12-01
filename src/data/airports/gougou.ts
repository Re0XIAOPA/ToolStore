import type { Airport } from '../types';

const gougou: Airport = {
  slug: 'gougou',
  name: '狗狗加速',
  tagline: '稳定快速，价格偏月付',
  description: [
    '稳定快速、速度有保障，秒开 4K，价格偏向月付。节点以 IPLC 专线接入为主，适合追求轻量订阅的用户。',
  ],
  logo: '/images/airports/gougou.png',
  mark: { text: '狗', from: '#ff9966', to: '#ff5e62' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['稳定', '高速', '性价比', '月付'],
  site: 'https://go.dginv.click/#/register?code=FdXt0gA2',
  nodes: [
    { code: 'HK', region: '香港', route: 'IPLC 专线', multiplier: '1x' },
    { code: 'JP', region: '日本', route: 'IPLC 专线', multiplier: '1x' },
    { code: 'SG', region: '新加坡', route: 'IPLC 专线', multiplier: '1.5x' },
    { code: 'US', region: '美国', route: 'IPLC 专线', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan'],
  plans: [
    {
      name: '轻量',
      traffic: '150 GB / 月',
      billing: ['月付', '季付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: '标准',
      traffic: '400 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/gougou-plan.png', alt: '狗狗加速套餐截图' },
  ],
  reports: [],
  updated: '2025-06-27',
};

export default gougou;
