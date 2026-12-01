import type { Airport } from '../types';

const kuailei: Airport = {
  slug: 'kuailei',
  name: '快雷GO',
  tagline: 'IEPL 专线，流媒体全解锁',
  description: [
    '节点以 IEPL 专线为主，支持 TikTok、推特、Instagram、YouTube、Netflix、Disney+、ChatGPT 等常见服务。',
    '整体定位偏性价比，适合需要多地区节点与流媒体解锁的用户。',
  ],
  logo: '/images/airports/kuailei.png',
  mark: { text: '快', from: '#00c6ff', to: '#0072ff' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['稳定', '高速', '性价比'],
  site: 'https://kuailei.nnbhhxk.com/register?code=XVcVMy4e',
  nodes: [
    { code: 'HK', region: '香港', route: 'IEPL 专线', multiplier: '1x' },
    { code: 'JP', region: '日本', route: 'IEPL 专线', multiplier: '1x' },
    { code: 'TW', region: '台湾', route: 'IEPL 专线', multiplier: '1x' },
    { code: 'US', region: '美国', route: 'IEPL 专线', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],
  plans: [
    {
      name: '基础',
      traffic: '200 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '500 Mbps',
      devices: '3 台',
    },
    {
      name: '进阶',
      traffic: '500 GB / 月',
      billing: ['月付', '季付', '年付'],
      speed: '1 Gbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/kuailei-plan.png', alt: '快雷GO 套餐截图' },
  ],
  reports: [],
  updated: '2025-07-16',
};

export default kuailei;
