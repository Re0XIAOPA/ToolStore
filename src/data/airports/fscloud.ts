import type { Airport } from '../types';

const fscloud: Airport = {
  slug: 'fscloud',
  name: 'FSCloud',
  tagline: '家宽速度，万人群聊在用',
  description: [
    '家宽速度、万人群聊使用，秒开 4K，可直接访问。流量档位分为小份（100 GB）、中份（350 GB）、大份（1.2 TB）三档，全部节点可用、不限速、不限设备数量。',
    '小份按年付 / 两年付 / 三年付出售，中份支持季付到三年付，大份从月付起即可购买，长周期折算下来单价更低，适合家庭与小型团队共用。',
  ],
  logo: '/images/airports/FSCloud.png',
  mark: { text: 'FS', from: '#0f2027', to: '#2c5364' },
  category: 'paid',
  lines: ['direct'],
  deal: true,
  dealNote: '年付折合 ¥1.08/月 · 100 GB',
  tags: ['稳定', '高速', '性价比', '家宽'],
  site: 'https://dash.fscloud.cc/#/register?code=LQF59pkU',
  plans: [
    {
      name: '小份套餐',
      traffic: '100 GB / 月',
      price: '年付 ¥13 · 两年付 ¥25 · 三年付 ¥35',
      billing: ['年付', '两年付', '三年付'],
      speed: '不限速',
      devices: '不限制',
      recommended: true,
    },
    {
      name: '中份套餐',
      traffic: '350 GB / 月',
      price: '季付 ¥12 · 半年付 ¥18 · 年付 ¥34 · 三年付 ¥98',
      billing: ['季付', '半年付', '年付', '三年付'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: '大份套餐',
      traffic: '1.2 TB / 月',
      price: '月付 ¥12 · 季付 ¥32 · 半年付 ¥58 · 年付 ¥112 · 两年付 ¥210 · 三年付 ¥280',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '不限速',
      devices: '不限制',
    },
  ],
  reports: [],

  updated: '2026-12-01',
};

export default fscloud;
