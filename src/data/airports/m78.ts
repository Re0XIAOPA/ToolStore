import type { Airport } from '../types';

const m78: Airport = {
  slug: 'm78',
  name: 'M78星云',
  tagline: '三网 BGP 入口 + 自家客户端，年付送流媒体车位',
  description: [
    'M78星云走三网 BGP 入口，最高 2000 Mbps，套餐从 150G 到 1000G 按月重置，另有 300G 不过期流量包。覆盖 20 多个国家与地区，含部分稀有地区节点，并自带 Emby 影库（上万部 4K）。',
    '只能用官方客户端，支持苹果、安卓、Apple TV、OpenWrt、Linux 与 PC；无退款政策。年付的高级 500G 送迪士尼车位、650G 送奈飞车位（需发工单，用了优惠码就不送账号）。官网没写清出口传输类型，暂收在「未分类」。',
  ],
  logo: '/images/airports/m78.png',
  mark: { text: 'M78', from: '#0b1e4b', to: '#3b82f6' },
  category: 'paid',
  tags: ['BGP 入口', '官方客户端', 'EMBY 影库', '流媒体解锁'],
  site: 'https://m78star.cloud/#/register?code=NAzEMfp7',
  promos: [
    { name: '季付 85 折', code: 'season85', note: '季付可用', end: '2026-12-16' },
    { name: '半年付 82 折', code: 'halfyear82', note: '半年付可用', end: '2026-12-16' },
    { name: '年付 8 折', code: 'year80', note: '年付可用', end: '2026-12-16' },
  ],
  plans: [
    {
      name: '中级套餐 150G',
      traffic: '150 GB / 30 天',
      price: '¥ 12.80 / 月 · ¥ 139 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '不限',
      recommended: true,
    },
    {
      name: '超值套餐 300G',
      traffic: '300 GB / 30 天',
      price: '¥ 22.80 / 月 · ¥ 249 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '不限',
    },
    {
      name: '高级套餐 500G',
      traffic: '500 GB / 30 天',
      price: '¥ 35 / 月 · ¥ 420 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '不限',
    },
    {
      name: '高级套餐 650G（年付送奈飞）',
      traffic: '650 GB / 30 天',
      price: '¥ 49 / 月 · ¥ 588 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '不限',
    },
    {
      name: '顶级套餐 1000G',
      traffic: '1000 GB / 30 天',
      price: '¥ 69.90 / 月 · ¥ 799 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '不限',
    },
    {
      name: '不过期套餐 300G',
      traffic: '300 GB 一次性',
      price: '¥ 99.00',
      billing: ['一次性'],
      speed: '最高 2000 Mbps',
      devices: '不限',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-02',
};

export default m78;
