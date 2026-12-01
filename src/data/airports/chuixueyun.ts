import type { Airport } from '../types';

const chuixueyun: Airport = {
  slug: 'chuixueyun',
  name: '吹雪云',
  tagline: 'IPLC / IEPL 专线，按购买日重置流量',
  description: [
    '吹雪云以 IPLC / IEPL 跨境专线为主，全球优质线路、节点针对日常使用做过优化，标称无高倍率陷阱、买多少用多少，不记录后台日志，流媒体解锁以实测为准。',
    '月付套餐 512G–10240G，按购买日重置；另有 8888G / 18888G / 48888G 三档一次性流量包，用完为止。设备上限 10–50 台，特殊商品不支持退款，禁止滥用发包。',
  ],
  logo: '/images/airports/chuixueyun.png',
  category: 'paid',
  lines: ['dedicated'],
  deal: true,
  dealNote: '年付 ¥48 · 512G（折合 ¥4/月）',
  tags: ['IPLC', '流媒体', '无高倍率'],
  site: 'https://xn--9kqs1lo79d.com/#/register?code=mFzNjvrC',
  channel: 'https://t.me/chuixueyun',
  group: 'https://t.me/chuixueyun_chat',
  plans: [
    {
      name: '雪堆 512G',
      traffic: '512 GB / 月',
      price: '月付 ¥4 · 季付 ¥12 · 半年付 ¥24 · 年付 ¥48 · 两年付 ¥96 · 三年付 ¥144',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '10 台',
    },
    {
      name: '雪山 1024G',
      traffic: '1024 GB / 月',
      price: '月付 ¥6 · 季付 ¥18 · 半年付 ¥36 · 年付 ¥72 · 两年付 ¥144 · 三年付 ¥216',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '20 台',
      recommended: true,
    },
    {
      name: '雪岭 5120G',
      traffic: '5120 GB / 月',
      price: '月付 ¥20 · 季付 ¥60 · 半年付 ¥120 · 年付 ¥240 · 两年付 ¥480 · 三年付 ¥720',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '30 台',
    },
    {
      name: '雪域 10240G（团体套餐）',
      traffic: '10240 GB / 月',
      price: '月付 ¥30 · 季付 ¥90 · 半年付 ¥180 · 年付 ¥360 · 两年付 ¥720 · 三年付 ¥1080',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '50 台',
    },
    {
      name: '雪山 8888G 一次性',
      traffic: '8888 GB（用完为止）',
      price: '一次性 ¥138',
      billing: ['一次性'],
      devices: '20 台',
    },
    {
      name: '雪岭 18888G 一次性',
      traffic: '18888 GB（用完为止）',
      price: '一次性 ¥238',
      billing: ['一次性'],
      devices: '30 台',
    },
    {
      name: '雪域 48888G 一次性（团体套餐）',
      traffic: '48888 GB（用完为止）',
      price: '一次性 ¥488',
      billing: ['一次性'],
      devices: '50 台',
    },
  ],
  updated: '2026-12-01',
};

export default chuixueyun;
