import type { Airport } from '../types';

const gougou: Airport = {
  slug: 'gougou',
  name: '狗狗加速',
  tagline: '四档流量套餐，AnyTLS / Hysteria2 多协议',
  description: [
    '套餐按月流量分四档：标准 160 GB、高级 200 GB、豪华 500 GB、团队 5 TB。标准档限速 100 Mbps，高级与豪华不限速；节点随档位扩张，从 23 个国家 / 65 个节点到 30 个国家 / 85 个节点，四档均支持续费。',
    '协议同时提供 AnyTLS、Hysteria2、Mieru、Naive 与 VMess，全平台客户端通用。半年付、年付有折扣，多人共享会被封号；当月流量用完需买流量重制包，流量在订单日清空。',
  ],
  logo: '/images/airports/gougou.png',
  mark: { text: '狗', from: '#ff9966', to: '#ff5e62' },
  category: 'paid',
  lines: ['relay'],
  tags: ['多协议', '不限速', '可续费', '直连为主'],
  site: 'https://go.dginv.click/#/register?code=FdXt0gA2',
  protocols: ['AnyTLS', 'Hysteria2', 'Mieru', 'Naive', 'VMess'],
  plans: [
    {
      name: '标准套餐',
      traffic: '160 GB / 月',
      nodes: '65 节点 · 23 个地区 · 159 个出口 IP',
      price: '¥ 16.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 16.90' },
        { cycle: '半年付', price: '¥ 94.90' },
        { cycle: '年付', price: '¥ 179.90' },
      ],
      billing: ['月付', '半年付', '年付'],
      speed: '限速 100 Mbps',
      devices: '2 台',
    },
    {
      name: '高级套餐',
      traffic: '200 GB / 月',
      nodes: '76 节点 · 24 个地区 · 166 个出口 IP',
      price: '¥ 24.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 24.90' },
        { cycle: '半年付', price: '¥ 129.90' },
        { cycle: '年付', price: '¥ 239.90' },
      ],
      billing: ['月付', '半年付', '年付'],
      speed: '不限速',
      devices: '3 台',
      recommended: true,
    },
    {
      name: '豪华套餐',
      traffic: '500 GB / 月',
      nodes: '85 节点 · 30 个地区 · 176 个出口 IP',
      price: '¥ 39.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 39.90' },
        { cycle: '季付', price: '¥ 109.90' },
        { cycle: '半年付', price: '¥ 199.90' },
        { cycle: '年付', price: '¥ 359.90' },
        { cycle: '两年付', price: '¥ 599.90' },
      ],
      billing: ['月付', '季付', '半年付', '年付', '两年付'],
      speed: '不限速',
      devices: '5 台',
    },
    {
      name: '团队使用套餐',
      traffic: '5 TB / 月',
      nodes: '85 节点 · 30 个地区 · 176 个出口 IP',
      price: '¥ 1,024.90 / 月',
      prices: [{ cycle: '月付', price: '¥ 1,024.90' }],
      billing: ['月付'],
      speed: '不限速、不限请求量',
      devices: '不限人数与设备',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/gougou-plan.png', alt: '狗狗加速套餐截图' },
  ],
  reports: [],
  updated: '2026-12-06',
};

export default gougou;
