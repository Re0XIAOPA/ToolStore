import type { Airport } from '../types';

const aptvpn: Airport = {
  slug: 'aptvpn',
  name: 'APT加速',
  tagline: 'IEPL 三网入口，五档套餐加永久流量包',
  description: [
    'APT加速以 IEPL 三网入口为主，高级及以上套餐叠加 BGP 入口，专业套餐再加一条备用线路。全系不限设备数（轻量档仅 1 台），带宽 50–2000 Mbps，按流量分 50G 到 2000G 五档。',
    '轻量、标准、高级、专业四档按月重置流量，年付有 4.13–7.56 折不等的折扣；另有 ¥320 的 3000G 永久流量包，用完为止。流媒体与 AI 站点均标注已解锁，套餐以控制台结算页为准。',
  ],
  logo: '/images/airports/aptvpn.png',
  mark: { text: 'APT', from: '#204378', to: '#3b6ea5' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['IEPL', '三网入口', '流媒体解锁', 'AI 解锁'],
  site: 'https://www.aptvpn.com/#/register?code=USOvsEav',
  plans: [
    {
      name: '轻量套餐',
      traffic: '50 GB / 月',
      price: '¥ 20 / 月 · ¥ 99 / 年',
      billing: ['月付', '年付'],
      speed: '50 Mbps',
      devices: '1 台',
    },
    {
      name: '标准套餐',
      traffic: '500 GB / 月',
      price: '¥ 25 / 月 · ¥ 199 / 年',
      billing: ['月付', '年付'],
      speed: '1000 Mbps',
      devices: '不限',
      recommended: true,
    },
    {
      name: '高级套餐',
      traffic: '1000 GB / 月',
      price: '¥ 35 / 月 · ¥ 299 / 年',
      billing: ['月付', '年付'],
      speed: '1500 Mbps',
      devices: '不限',
    },
    {
      name: '专业套餐',
      traffic: '2000 GB / 月',
      price: '¥ 55 / 月 · ¥ 499 / 年',
      billing: ['月付', '年付'],
      speed: '2000 Mbps',
      devices: '不限',
    },
    {
      name: '按量套餐',
      traffic: '3000 GB 一次性',
      price: '¥ 320',
      billing: ['一次性'],
      speed: '2000 Mbps',
      devices: '不限',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default aptvpn;
