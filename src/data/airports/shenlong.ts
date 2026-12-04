import type { Airport } from '../types';

const shenlong: Airport = {
  slug: 'shenlong',
  name: '神龙机场',
  tagline: '全线 IEPL 三网入口，三档周期 + 两档永久流量包',
  description: [
    '神龙机场全线 IEPL 入口，三网独立入口，标称高 SLA 保证；无高倍率，隧道端对端加密，宣称支持流媒体解锁与原生家宽 IP。周期套餐 5 台在线设备，技术支持 12:00–21:00。',
    '小杯 / 中杯 / 大杯三档按月重置流量（100G / 180G / 400G），另有 256G 与 1024G 两档永久流量包：不限时长、用完为止、不限设备。长期优惠码 ShenLong。',
  ],
  logo: '/images/airports/shenlong.png',
  mark: { text: '龙', from: '#c2410c', to: '#7c2d12' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['IEPL', '三网入口', '流媒体解锁', '原生家宽 IP', '无倍率'],
  site: 'https://shenlong.wiki/#/register?code=UOOIp6ey',
  promo: { name: '长期优惠码', code: 'ShenLong', note: '长期有效，下单时填入', end: 'forever' },
  channel: 'https://t.me/shenlong',
  group: 'https://t.me/shenlongairport',
  plans: [
    {
      name: '小杯 100G',
      traffic: '100 GB / 月',
      price: '月付 ¥10 · 季付 ¥30 · 半年付 ¥55 · 年付 ¥100 · 两年付 ¥200 · 三年付 ¥300',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
    },
    {
      name: '中杯 180G',
      traffic: '180 GB / 月',
      price: '月付 ¥15 · 季付 ¥45 · 半年付 ¥80 · 年付 ¥150 · 两年付 ¥300 · 三年付 ¥450',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
    },
    {
      name: '大杯 400G',
      traffic: '400 GB / 月',
      price: '月付 ¥30 · 季付 ¥90 · 半年付 ¥170 · 年付 ¥300 · 两年付 ¥600 · 三年付 ¥900',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
      recommended: true,
    },
    {
      name: '永久流量包 256G',
      traffic: '256 GB（用完为止）',
      price: '¥ 45 / 一次性',
      billing: ['一次性'],
      devices: '不限',
    },
    {
      name: '永久流量包 1024G',
      traffic: '1024 GB（用完为止）',
      price: '¥ 149 / 一次性',
      billing: ['一次性'],
      devices: '不限',
    },
  ],
  updated: '2026-12-05',
};

export default shenlong;
