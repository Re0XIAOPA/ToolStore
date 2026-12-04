import type { Airport } from '../types';

const tapcloud: Airport = {
  slug: 'tapcloud',
  name: 'Tapcloud',
  tagline: 'IPT 专线，不限设备可家庭共享',
  description: [
    'Tapcloud 走 IPT（IP Transit）专线，Premium / Standard / Starter 三档月付 500G / 200G / 100G，另有 1000G、300G、100G 三个一次性流量包。周期套餐每月按订单日重置流量，不限每日用量，速率标称 5000 Mbps。',
    '不限同时在线设备，允许家庭成员共用；周期套餐附赠 Emby 影视库。流媒体与 AI 解锁覆盖 Netflix、Disney+、ChatGPT、HBO、BiliBili、Bahamut。',
    '使用规矩：订阅仅限个人使用，禁止共享给他人，禁止 BT 下载；虚拟商品暂不支持退款。',
  ],
  logo: '/images/airports/tapcloud.png',
  mark: { text: 'T', from: '#6366f1', to: '#0f172a' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['IPT 专线', '不限设备', '流媒体', 'Emby'],
  site: 'https://tapcloud.me/web/#/login?code=KqrWU3y7',
  plans: [
    {
      name: 'Premium',
      traffic: '500 GB / 月',
      price: '¥ 40 / 月 · ¥ 114 / 季 · ¥ 216 / 半年 · ¥ 408 / 年 · ¥ 768 / 两年 · ¥ 1080 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '5000 Mbps',
      devices: '不限',
      recommended: true,
    },
    {
      name: 'Standard',
      traffic: '200 GB / 月',
      price: '¥ 20 / 月 · ¥ 57 / 季 · ¥ 108 / 半年 · ¥ 204 / 年 · ¥ 384 / 两年 · ¥ 540 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '5000 Mbps',
      devices: '不限',
    },
    {
      name: 'Starter',
      traffic: '100 GB / 月',
      price: '¥ 12 / 月 · ¥ 34.20 / 季 · ¥ 64.80 / 半年 · ¥ 122.40 / 年 · ¥ 230.40 / 两年 · ¥ 324 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '5000 Mbps',
      devices: '不限',
    },
    {
      name: 'Max Pack 1000G',
      traffic: '1000 GB / 用完为止',
      price: '¥ 180 / 一次性',
      billing: ['一次性'],
      speed: '5000 Mbps',
      devices: '不限',
    },
    {
      name: 'Daily Pack 300G',
      traffic: '300 GB / 用完为止',
      price: '¥ 80 / 一次性',
      billing: ['一次性'],
      speed: '5000 Mbps',
      devices: '不限',
    },
    {
      name: 'Lite Pack 100G',
      traffic: '100 GB / 用完为止',
      price: '¥ 40 / 一次性',
      billing: ['一次性'],
      speed: '5000 Mbps',
      devices: '不限',
    },
  ],
  updated: '2026-12-04',
};

export default tapcloud;
