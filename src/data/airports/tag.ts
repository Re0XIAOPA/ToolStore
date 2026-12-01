import type { Airport } from '../types';

const tag: Airport = {
  slug: 'tag',
  name: 'TAG',
  tagline: '330+ 条线路的 IEPL 专线机场',
  description: [
    'TAG 主打 IEPL 专线高速线路，国内 BGP 多线接入，全套餐均为 Shadowsocks 协议，官方标称提供 330+ 条高速加速线路，覆盖全球 100+ 个国家和地区（含卫星网络）。',
    '官方宣称解锁 Netflix、Hulu、HBO、Disney+、Dazn 等主流流媒体，以及 ChatGPT、Claude、Gemini、Cursor 等 AI 工具。服务仅限中国大陆使用，海外与新疆无法使用；不保证 TikTok 可用，也不保证修改抖音、快手、微博、B 站等大陆应用的定位。',
    '三档套餐均最多支持 10 台设备，峰值带宽 500 Mbps；Bronze 为季付，Silver 与 Gold 为月付。',
  ],
  mark: { text: 'TAG', from: '#ff5a5f', to: '#c9184a' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['流媒体解锁', 'AI 解锁', '10 台设备'],
  site: 'https://user.tagss14.pro/#/auth/WLuA9Rbq',
  nodes: [
    { region: '全球 100+ 国家 / 地区', route: 'IEPL 专线', multiplier: '1x' },
  ],
  protocols: ['Shadowsocks'],
  plans: [
    {
      name: 'Bronze',
      traffic: '250 GB / 月',
      price: '¥ 185 / 季 · ¥ 363 / 半年 · ¥ 720 / 年',
      billing: ['季付', '半年付', '年付'],
      speed: '最高 500 Mbps',
      devices: '10 台',
      recommended: true,
    },
    {
      name: 'Silver',
      traffic: '500 GB / 月',
      price: '¥ 114 / 月 · ¥ 343 / 季 · ¥ 681 / 半年 · ¥ 1351 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 500 Mbps',
      devices: '10 台',
    },
    {
      name: 'Gold',
      traffic: '1000 GB / 月',
      price: '¥ 219 / 月 · ¥ 658 / 季 · ¥ 1260 / 半年 · ¥ 2426 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 500 Mbps',
      devices: '10 台',
    },
    {
      name: 'Special',
      traffic: '200 GB（一次性）',
      price: '¥ 162 / 年',
      billing: ['一次性'],
      speed: '最高 300 Mbps',
      devices: '5 台',
    },
    {
      name: 'Team',
      traffic: '3000 GB / 月',
      price: '¥ 658 / 月 · ¥ 1964 / 季 · ¥ 3927 / 半年 · ¥ 7854 / 年',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '最高 500 Mbps',
      devices: '30 台',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/tag-plan.png', alt: 'TAG 套餐与全套餐权益说明' },
  ],
  reports: [],
  updated: '2026-12-01',
};

export default tag;
