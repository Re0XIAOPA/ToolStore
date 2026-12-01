import type { Airport } from '../types';

const inets: Airport = {
  slug: 'inets',
  name: 'iNets',
  tagline: '接入多类高端线路的十年老牌',
  description: [
    '运营超十年的老牌一线机场，是跨境出行、海外娱乐与办公的优质网络后盾。全面接入 163PP、CN2GIA、9929、CMIN2、4837、CMI 等多类高端线路，覆盖港、日、台、新、韩、美、德、英、荷等全球多区域节点。',
    '提供三网精品直连线路，日本等地另有 9929 专线节点，并针对游戏做单独优化，延迟、稳定性和带宽均达一流水准；轻松解锁 Netflix、Disney+ 等流媒体及 ChatGPT 等 AI 工具。支持多种订阅格式与主流客户端，全程不限速、不限制连接数。',
  ],
  logo: '/images/airports/inets.png',
  mark: { text: 'iN', from: '#0a84ff', to: '#5ac8fa' },
  category: 'paid',
  lines: ['direct'],
  featured: true,
  tags: ['Reality 协议', '不限制连接', '不限速'],
  site: 'https://inets.io/#/register?code=EquCu65T',
  nodes: [
    { code: 'HK', region: '香港', route: 'CN2GIA / 163PP', multiplier: '1x' },
    { code: 'JP', region: '日本', route: '9929 专线', multiplier: '1x' },
    { code: 'SG', region: '新加坡', route: '直连', multiplier: '1x' },
    { code: 'US', region: '美国', route: 'CN2GIA / CMIN2', multiplier: '1x' },
    { code: 'DE', region: '德国', route: '直连', multiplier: '1.5x' },
    { code: 'GB', region: '英国', route: '直连', multiplier: '1.5x' },
  ],
  protocols: ['VLESS Reality', 'Hysteria2', 'Trojan'],
  plans: [
    {
      name: 'Micro',
      traffic: '50 GB / 月',
      price: '¥ 6 / 月',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: 'Mini',
      traffic: '100 GB / 月',
      price: '¥ 12 / 月',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: 'Standard',
      traffic: '200 GB / 月',
      price: '¥ 24 / 月',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
      recommended: true,
    },
    {
      name: 'Pro',
      traffic: '300 GB / 月',
      price: '¥ 33 / 月',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: 'ProPlus',
      traffic: '500 GB / 月',
      price: '¥ 55 / 月',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/inets-report.png', alt: 'iNets 五档套餐与线路说明' },
  ],
  reports: [],
  updated: '2026-11-30',
};

export default inets;
