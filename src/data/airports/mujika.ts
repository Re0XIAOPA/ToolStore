import type { Airport } from '../types';

const mujika: Airport = {
  slug: 'mujika',
  name: 'MujikaNetwork',
  tagline: 'IEPL 专线，自动切换香港中转',
  description: [
    'MujikaNetwork 走 IEPL 专线，自动切换香港中转接入点，Basic / Standard / Premium / Elite 四档月付 ¥5 / 17.90 / 29.90 / 59.90，流量 25 / 150 / 250 / 500 GB，峰值 1000 Mbps。',
    '另有 Mujika One Project 100 GB 不限时一次性 ¥45.90。全系解锁流媒体（不保证 TikTok），无退款；续费需等当前套餐到期，提前重置需购买流量重置包。',
  ],
  logo: '/images/airports/mujika.png',
  mark: { text: 'M', from: '#111827', to: '#64748b' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['流媒体解锁', '香港中转', '不限时流量包'],
  site: 'https://my.mujika.pro/#/register?code=kANmlwbk',
  plans: [
    {
      name: 'Basic Plan',
      traffic: '25 GB / 月',
      price: '¥ 5 / 月 · ¥ 15 / 季 · ¥ 60 / 年',
      billing: ['月付', '季付', '年付'],
      speed: '1000 Mbps',
    },
    {
      name: 'Standard Plan',
      traffic: '150 GB / 月',
      price: '¥ 17.90 / 月 · ¥ 52.90 / 季 · ¥ 213.90 / 年',
      billing: ['月付', '季付', '年付'],
      speed: '1000 Mbps',
    },
    {
      name: 'Premium Plan',
      traffic: '250 GB / 月',
      price: '¥ 29.90 / 月 · ¥ 88.90 / 季 · ¥ 358.90 / 年',
      billing: ['月付', '季付', '年付'],
      speed: '1000 Mbps',
    },
    {
      name: 'Elite Plan',
      traffic: '500 GB / 月',
      price: '¥ 59.90 / 月 · ¥ 178.90 / 季 · ¥ 718.90 / 年',
      billing: ['月付', '季付', '年付'],
      speed: '1000 Mbps',
    },
    {
      name: 'Mujika One Project',
      traffic: '100 GB（一次性）',
      price: '¥ 45.90 / 一次性',
      billing: ['一次性'],
      speed: '1000 Mbps',
    },
  ],
  updated: '2026-12-01',
};

export default mujika;
