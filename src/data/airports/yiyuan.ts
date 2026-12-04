import type { Airport } from '../types';

const yiyuan: Airport = {
  slug: 'yiyuan',
  name: '一元机场',
  tagline: '价格极低，年付十几块可用一年',
  description: [
    '主打低价的机场，年付 ¥12 起，折合每月约 ¥1，适合预算极紧或只需要备用线路的用户。地区覆盖香港、日本、新加坡、美国，解锁 Netflix、Disney+，不限速、不限连接数。',
    '需要自己配置客户端，官方有使用文档，上手前建议先读一遍。官方明确不提供退款服务，购买前请自行确认。',
  ],
  logo: '/images/airports/yiyuan.png',
  mark: { text: '一元', from: '#f7971e', to: '#ffd200' },
  category: 'paid',
  deal: true,
  dealNote: '年付 ¥12 · 500 GB，折合 ¥1/月',
  tags: ['低价', '性价比', '不限设备', '年付优惠'],
  site: 'https://xn--4gq62f52gdss.top/#/register?code=FpjDSWpU',
  plans: [
    {
      name: '传家宝-500G',
      traffic: '500 GB / 月',
      price: '年付 ¥12 · 两年付 ¥20',
      billing: ['年付', '两年付'],
      speed: '不限速',
      devices: '不限连接数',
      recommended: true,
    },
    {
      name: '传世珍宝-2000G',
      traffic: '2000 GB / 月',
      price: '月付 ¥5 · 季付 ¥15 · 年付 ¥39',
      billing: ['月付', '季付', '年付'],
      speed: '不限速',
      devices: '不限连接数',
    },
    {
      name: '艺术典藏-4000G',
      traffic: '4000 GB / 月',
      price: '月付 ¥7 · 年付 ¥69',
      billing: ['月付', '年付'],
      speed: '不限速',
      devices: '不限连接数',
    },
  ],
  reports: [],
  updated: '2026-12-01',
};

export default yiyuan;
