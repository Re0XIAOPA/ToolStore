import type { Airport } from '../types';

const cokecloud: Airport = {
  slug: 'cokecloud',
  name: 'CokeCloud 可乐云',
  tagline: '便宜、专线、多设备不限速',
  description: [
    '便宜、稳定、专线高速，节点多、支持多设备、不限速。节点倍率 1x，解锁流媒体，覆盖港、欧美、东南亚等多地区。',
    '套餐结构清晰，适合需要稳定专线且预算有限的用户。',
  ],
  logo: '/images/airports/CokeCloud.png',
  mark: { text: 'C', from: '#eb3349', to: '#f45c43' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['稳定', '高速', '性价比'],
  site: 'https://cokecloud.net/#/register?code=F7gWu5IA',
  nodes: [
    { code: 'HK', region: '香港', route: 'IPLC 专线', multiplier: '1x' },
    { code: 'JP', region: '日本', route: 'IPLC 专线', multiplier: '1x' },
    { code: 'SG', region: '新加坡', route: 'IPLC 专线', multiplier: '1x' },
    { code: 'US', region: '美国', route: 'IPLC 专线', multiplier: '1x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],
  plans: [
    {
      name: '轻量',
      traffic: '200 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '不限制',
    },
    {
      name: '标准',
      traffic: '500 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '1 Gbps',
      devices: '不限制',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/cokecloud-plan.png', alt: 'CokeCloud 套餐截图' },
  ],
  reports: [],
  updated: '2026-11-30',
};

export default cokecloud;
