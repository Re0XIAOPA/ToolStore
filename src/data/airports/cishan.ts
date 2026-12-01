import type { Airport } from '../types';

const cishan: Airport = {
  slug: 'cishan',
  name: '慈善机场',
  tagline: '年付 ¥13.99 起的低价直连',
  description: [
    '慈善机场走纯直连、不加隧道中转，全站节点 1 倍率、不限速、不限设备数量（仅限个人使用，禁止多人共享），可解锁流媒体与 ChatGPT。',
    '小杯 200 GB / 月、年付 ¥13.99；中杯 500 GB / 月、年付 ¥32.99；大杯 3000 GB / 月、月付 ¥9.99。小杯与中杯只能年付，想月付只能选大杯。',
  ],
  logo: '/images/airports/cishan.png',
  mark: { text: '慈', from: '#f43f5e', to: '#fbbf24' },
  category: 'paid',
  lines: ['direct'],
  deal: true,
  dealNote: '年付 ¥13.99 · 200 GB',
  tags: ['超低价', '直连', '1 倍率', '不限设备'],
  site: 'https://xn--30rs3bu7r87f.com/#/register?code=E76obvgn',
  group: 'https://t.me/+zwwl7ZOVjl05YjA9',
  plans: [
    {
      name: '小杯',
      traffic: '200 GB / 月',
      price: '¥ 13.99 / 年',
      billing: ['年付'],
      speed: '不限速',
      devices: '不限（仅个人）',
    },
    {
      name: '中杯',
      traffic: '500 GB / 月',
      price: '¥ 32.99 / 年',
      billing: ['年付'],
      speed: '不限速',
      devices: '不限（仅个人）',
    },
    {
      name: '大杯',
      traffic: '3000 GB / 月',
      price: '¥ 9.99 / 月',
      billing: ['月付'],
      speed: '不限速',
      devices: '不限（仅个人）',
      recommended: true,
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default cishan;
