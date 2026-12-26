import type { Airport } from '../types';

const luwu: Airport = {
  slug: 'luwu',
  name: 'Luwu Network',
  aliases: ['鹿雾', 'LUWU', '鹿雾机场'],
  tagline: '鹿雾 LUWU：七国直连与中转，月付 ¥9.9 起',
  description: [
    'Luwu Network（鹿雾 LUWU）走直连与中转混合线路，支持 VLESS（含 UDP）与 Hysteria2；节点覆盖美国、香港、日本、新加坡、德国、越南、摩尔多瓦，官方标称 20+ 全球节点，港台有家宽与原生 IP。不限速，流量不计倍率。',
],
  logo: '/images/airports/luwu.png',
  mark: { text: 'LW', from: '#38bdf8', to: '#0369a1' },
  category: 'paid',
  lines: ['direct', 'relay'],
  deal: true,
  dealNote: '年付 ¥94.8 · 折合 ¥7.9/月',
  featured: true,
  regular: true,
  rank: 1,
  showcase: 1,
  tags: ['直连 + 中转', 'VLESS', 'Hysteria2', '不限速', '限时 5 折'],
  site: 'https://luwu.fyi/console/register?aff=XNT7DT',
  protocols: ['VLESS', 'Hysteria2'],
  nodes: [
    { code: 'US', region: '美国', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'HK', region: '香港', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'JP', region: '日本', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'SG', region: '新加坡', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'DE', region: '德国', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'VN', region: '越南', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
    { code: 'MD', region: '摩尔多瓦', route: '直连 / 中转', protocol: 'VLESS / Hysteria2' },
  ],
  plans: [
    {
      name: '入门版',
      traffic: '200 GB / 月',
      price: '月付 ¥9.9 · 年付 ¥94.8',
      billing: ['月付', '年付'],
      prices: [
        { cycle: '月付', price: '¥9.9' },
        { cycle: '年付', price: '¥94.8' },
      ],
      devices: '3 台',
      speed: '不限速',
      nodes: '20+ 节点 · 基础流媒体解锁',
    },
    {
      name: '专业版',
      traffic: '500 GB / 月',
      price: '月付 ¥14.9 · 年付 ¥142.8',
      billing: ['月付', '年付'],
      prices: [
        { cycle: '月付', price: '¥14.9' },
        { cycle: '年付', price: '¥142.8' },
      ],
      devices: '5 台',
      speed: '不限速',
      nodes: '20+ 节点 · 全流媒体解锁 · 优先客服',
      recommended: true,
    },
    {
      name: '旗舰版',
      traffic: '1000 GB / 月',
      price: '月付 ¥19.9 · 年付 ¥190.8',
      billing: ['月付', '年付'],
      prices: [
        { cycle: '月付', price: '¥19.9' },
        { cycle: '年付', price: '¥190.8' },
      ],
      devices: '10 台',
      speed: '不限速',
      nodes: '20+ 节点 · 全流媒体解锁 · CN2 精品节点 · 1 对 1 客服',
    },
    {
      name: '流量补充包',
      traffic: '100 / 200 / 500 GB',
      price: '¥6 / ¥10 / ¥20',
      billing: ['一次性'],
      nodes: '余额永久保留，需有效套餐才能使用',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/luwu-plans-month.webp', alt: 'Luwu 套餐价目表（月付三档）' },
    { src: '/images/airports-imgs/luwu-plans-year.webp', alt: 'Luwu 套餐价目表（年付三档）' },
  ],
  updated: '2026-12-26',
};

export default luwu;
