import type { Airport } from '../types';

const laogou: Airport = {
  slug: 'laogou',
  name: '老狗机场',
  tagline: '按份买流量，经济 / 优选 / 精品三档节点',
  description: [
    '老狗机场按「份」卖流量，分 30 天、90 天、永久三种有效期，每份独立生效、不按月重置。节点分无优化、经济、优选、精品四种线路，同一份流量按倍率折算：经济 1x、优选 1.75x、精品 2.5x。',
    '节点覆盖香港、台湾、日本、新加坡、菲律宾、美国、加拿大、荷兰，另有香港 / 美国 / 日本独享线路、19 地区 AI 专用独享与四个地区的顶级白金线路。AI 独享三网直连非 CN2，晚高峰会丢包，更适合 AI 账号隔离而非日常办公。',
  ],
  logo: '/images/airports/laogou.png',
  category: 'paid',
  tags: ['按量计费', '独享 IP', 'AI 专线'],
  site: 'https://laogou.biz/register?ref=AL7BBCC3B9',
  nodes: [
    { code: 'HK', region: '香港', count: 31, route: '优选', multiplier: '—' },
    { code: 'JP', region: '日本-东京', count: 10, route: '精品', multiplier: '—' },
    { code: 'JP', region: '日本-东京', count: 5, route: '优选', multiplier: '—' },
    { code: 'US', region: '美国-洛杉矶', count: 10, route: '精品', multiplier: '—' },
    { code: 'US', region: '美国-洛杉矶', count: 10, route: '经济', multiplier: '—' },
    { code: 'CA', region: '加拿大-温哥华', count: 10, route: '精品', multiplier: '—' },
    { code: 'NL', region: '荷兰-阿姆斯特丹', count: 5, route: '精品', multiplier: '—' },
    { code: 'SG', region: '新加坡', count: 5, route: '无优化', multiplier: '—' },
    { code: 'PH', region: '菲律宾-马尼拉', count: 5, route: '无优化', multiplier: '—' },
    { code: 'TW', region: '台湾-台北', count: 5, route: '无优化', multiplier: '—' },
  ],
  plans: [
    {
      name: '30 天 · 50 GiB',
      traffic: '50 GiB（经济节点，优选折算 28.57 GiB，精品 20 GiB）',
      price: '¥9.50 / 30 天',
      billing: ['月付'],
    },
    {
      name: '30 天 · 250 GiB',
      traffic: '250 GiB（经济节点，优选折算 142.85 GiB，精品 100 GiB）',
      price: '¥44 / 30 天',
      billing: ['月付'],
      recommended: true,
    },
    {
      name: '30 天 · 500 GiB',
      traffic: '500 GiB（经济节点，优选折算 285.71 GiB，精品 200 GiB）',
      price: '¥85 / 30 天',
      billing: ['月付'],
    },
    {
      name: '90 天 · 250 GiB',
      traffic: '250 GiB（经济节点，优选折算 142.85 GiB，精品 100 GiB）',
      price: '¥46 / 90 天',
      billing: ['季付'],
    },
    {
      name: '永久 · 250 GiB',
      traffic: '250 GiB（经济节点，优选折算 142.85 GiB，精品 100 GiB）',
      price: '¥47.50 一次性',
      billing: ['一次性'],
    },
    {
      name: '独享 · 香港 CN2GIA 800 GiB',
      traffic: '800 GiB / 期（30 天）· 800 GiB / 月（90 天）',
      price: '¥199 / 30 天 · ¥499 / 90 天',
      billing: ['月付', '季付'],
      speed: '200 Mbps 独享',
      devices: '独享 IP',
    },
    {
      name: '独享 · 美国 IDC 2000 GiB',
      traffic: '2000 GiB / 月',
      price: '半年付 ¥999（ISP 家宽版 ¥1580）',
      billing: ['半年付'],
      speed: '2.5 Gbps 独享',
      devices: '独享 IP',
    },
    {
      name: 'AI 专用独享 · 500 GiB',
      traffic: '500 GiB / 月（19 地区可选）',
      price: '月付 ¥99 · 季付 ¥282.15 · 半年付 ¥534.60 · 年付 ¥1009.80',
      billing: ['月付', '季付', '半年付', '年付'],
      devices: '独享 IP',
    },
    {
      name: '顶级白金线路 · 2000 GiB',
      traffic: '2000 GiB / 月（洛杉矶 / 东京 / 阿姆斯特丹 / 温哥华）',
      price: '¥1999 / 90 天',
      billing: ['季付'],
      devices: '独享 IP',
    },
  ],
  updated: '2026-12-01',
};

export default laogou;

