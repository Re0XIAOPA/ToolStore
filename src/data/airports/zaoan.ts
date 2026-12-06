import type { Airport } from '../types';

const zaoan: Airport = {
  slug: 'zaoan',
  name: '早安云',
  tagline: '十分优惠，适合做备用',
  description: [
    '十分优惠，推荐作为备用机场。节点以中转为主，日常浏览与轻量流媒体够用。',
  ],
  logo: '/images/airports/zaoan.png',
  mark: { text: '早', from: '#f6d365', to: '#fda085' },
  regular: true,
  rank: 3,
  category: 'paid',
  lines: ['relay'],
  tags: ['稳定', '高速', '性价比', '备用'],
  site: 'https://xn--9kqy92aw5h.net/#/register?code=O0Mcbu1C',
  nodes: [
    { code: 'US', region: '美国芝加哥', route: '中转', multiplier: '0.5x', protocol: 'Hysteria2' },
    { code: 'US', region: '美国洛杉矶', route: '中转', multiplier: '1.3x', protocol: 'Hysteria2' },
    { code: 'US', region: '美国洛杉矶', route: '中转', multiplier: '1.3x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'US', region: '美国纽约', route: '中转', multiplier: '0.5x', protocol: 'Hysteria2' },
    { code: 'US', region: '美国纽约', route: '中转', multiplier: '0.5x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'AU', region: '澳大利亚悉尼', route: '中转', multiplier: '1x', protocol: 'Hysteria2' },
    { code: 'AU', region: '澳大利亚悉尼', route: '中转', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'GB', region: '英国伦敦', route: '中转', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'GB', region: '英国伦敦', route: '中转', multiplier: '1x', protocol: 'Hysteria2' },
    { code: 'SG', region: '新加坡', route: '中转', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'SG', region: '新加坡', route: '中转', multiplier: '1x', protocol: 'Hysteria2' },
    { code: 'HK', region: '香港', route: '中转', multiplier: '1x', count: 2, protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'HK', region: '香港', route: '中转', multiplier: '1x', count: 2, protocol: 'Hysteria2' },
    { code: 'JP', region: '日本东京', route: '中转', multiplier: '1.2x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'JP', region: '日本东京', route: '中转', multiplier: '1.2x', protocol: 'Hysteria2' },
    { code: 'JP', region: '日本东京', route: '中转', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'JP', region: '日本东京', route: '中转', multiplier: '1x', count: 3, protocol: 'Hysteria2' },
  ],
  protocols: ['Hysteria2', 'VLESS'],
  plans: [
    {
      name: '月付小包',
      traffic: '100 GB / 月',
      billing: ['月付'],
      speed: '300 Mbps',
      devices: '3 台',
    },
    {
      name: '月付大包',
      traffic: '300 GB / 月',
      billing: ['月付', '季付'],
      speed: '500 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/zaoan-plan.png', alt: '早安云套餐截图' },
  ],
  reports: [],
  updated: '2026-12-01',
};

export default zaoan;
