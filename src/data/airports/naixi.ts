import type { Airport } from '../types';

const naixi: Airport = {
  slug: 'naixi',
  name: '奶昔机场',
  tagline: 'BGP 接入 + 专线传输的高端机场',
  description: [
    '佩奇家主站机场，一家以 IEPL 专线传输为主的高端机场，成立已有三年多。机场主比较佛系，机场是公司副业，因此整体风格偏稳健，长期在线。',
    '国内走 BGP 多线接入，出口为 IEPL 专线传输，晚高峰表现稳定。套餐按流量分档，支持 2 台设备起，适合日常流媒体与办公使用。如需更激进的线路，可关注他们家的副机场 AmyTelecom。',
  ],
  logo: '/images/airports/naixi.png',
  mark: { text: '奶', from: '#f8a5c2', to: '#e0567e' },
  category: 'paid',
  lines: ['dedicated'],
  featured: true,
  tags: ['高端机场', '老牌机场', '稳定', '高速'],
  site: 'https://naiixi.com/signupbyemail.aspx?MemberCode=b185bb15b4504ae7873ceb635488b0b820250906194555',
  nodes: [
    { code: 'HK', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x' },
    { code: 'JP', region: '日本', count: 27, route: 'IEPL 专线', multiplier: '1x' },
    { code: 'TW', region: '台湾', count: 1, route: 'IEPL 专线', multiplier: '1x' },
    { code: 'SG', region: '新加坡', count: 1, route: 'IEPL 专线', multiplier: '1x' },
    { code: 'US', region: '美国', count: 24, route: 'IEPL 专线', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],
  plans: [
    {
      name: 'Smart Access Air',
      traffic: '200 GB / 31 天',
      price: '¥ 71 起 / 31 天',
      billing: ['月付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '2 台',
    },
    {
      name: 'Smart Access',
      traffic: '500 GB / 31 天',
      price: '¥ 117.46 起 / 31 天',
      billing: ['月付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '2 台',
      recommended: true,
    },
    {
      name: 'Premium Access',
      traffic: '300 GB / 31 天',
      price: '¥ 162 / 31 天',
      billing: ['月付'],
      speed: 'Anycast 专线',
      devices: '5 台',
    },
  ],
  gallery: {
    shots: [
      { src: '/images/airports-imgs/naixi-plans.webp', alt: '基础服务：Smart Access 月付 / 半年付 / 年付三档' },
      { src: '/images/airports-imgs/naixi-air.webp', alt: '轻量级基础服务：Smart Access Air 三档套餐' },
      { src: '/images/airports-imgs/naixi-addon.webp', alt: '附加服务：Premium Access X12 与 Group Access' },
      { src: '/images/airports-imgs/naixi-netflix.webp', alt: 'Netflix 会员：30 / 180 / 360 天三档' },
      { src: '/images/airports-imgs/naixi-media.webp', alt: '流媒体会员：YouTube、Spotify、Disney+ 360 天' },
      { src: '/images/airports-imgs/naixi-account.webp', alt: '账号服务：ChatGPT、Prime、Office365' },
    ],
  },
  planShots: [
    { src: '/images/airports-imgs/naixi-report.png', alt: '奶昔机场套餐与增值服务价目表' },
  ],
  reports: [],
  updated: '2026-11-30',
};

export default naixi;
