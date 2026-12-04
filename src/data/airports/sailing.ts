import type { Airport } from '../types';

const sailing: Airport = {
  slug: 'sailing',
  name: 'Sailing·风帆',
  tagline: 'IEPL 专线，四档月付加不限时流量包',
  description: [
    'Sailing·风帆全线 IEPL 专线接入，标称 2000 Mbps Best-effort、动态低倍率，不限制 IP 与设备数；流媒体、ChatGPT、TikTok 均在解锁范围内。Tiny / Air / Basic / Premium 四档按月重置流量，25G 到 300G。',
    '另有 Light Pack 100G 一次性流量包，不限时、用完为止。官方说明写得很直白：只有基础客服，不提供技术售后，也不支持退款，购买前先读文档。季付档位价格以官网结算页为准。',
  ],
  logo: '/images/airports/sailing.png',
  mark: { text: '帆', from: '#0c1b48', to: '#1e3a8a' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['IEPL', '不限设备', '流媒体解锁', 'ChatGPT 解锁'],
  site: 'https://my.sailingnet.pro/zh/auth/signup?referrer=Yc9VmmXb',
  plans: [
    {
      name: 'Tiny Access 25GB',
      traffic: '25 GB / 月',
      price: '月付 ¥7.90 · 季付 ¥22.90',
      billing: ['月付', '季付'],
      speed: '2000 Mbps',
      devices: '不限',
    },
    {
      name: 'Air Access 100GB',
      traffic: '100 GB / 月',
      price: '月付 ¥18.90 · 季付 ¥54.90',
      billing: ['月付', '季付'],
      speed: '2000 Mbps',
      devices: '不限',
      recommended: true,
    },
    {
      name: 'Basic Access 200GB',
      traffic: '200 GB / 月',
      price: '月付 ¥37.90 · 季付 ¥109.90',
      billing: ['月付', '季付'],
      speed: '2000 Mbps',
      devices: '不限',
    },
    {
      name: 'Premium Access 300GB',
      traffic: '300 GB / 月',
      price: '月付 ¥55.90 · 季付以官网为准',
      billing: ['月付', '季付'],
      speed: '2000 Mbps',
      devices: '不限',
    },
    {
      name: 'Light Pack 100GB',
      traffic: '100 GB（用完为止）',
      price: '¥ 69.90 / 一次性',
      billing: ['一次性'],
      speed: '2000 Mbps',
      devices: '不限',
    },
  ],
  updated: '2026-12-05',
};

export default sailing;
