import type { Airport } from '../types';

const rustyun: Airport = {
  slug: 'rustyun',
  name: '秀云免费加速器',
  tagline: '白嫖套餐 100 GB，拉人可续费',
  description: [
    '免费档「白嫖套餐」每月 100 GB 流量、最多 3 台设备、限速 200 Mbps，流量每月 1 号重置。续费方式是在官方邀请下拉三个人购买该套餐，自动到账一个月。',
    '不想拉人的话可以买 ¥6/月 的 Go 套餐：不限流量、不限速、3 台在线设备，走更高级的线路。支持多平台使用，官方提供 7×24 小时技术支持。',
  ],
  logo: '/images/airports/rustyun.svg',
  mark: { text: '秀云', from: '#00c6ff', to: '#0072ff' },
  category: 'free',
  lines: [],
  tags: ['免费', '100 GB', '限速 200 Mbps', '拉人续费'],
  site: 'https://invite-rustyun.top/register?invite=pqTPpVPY',
  plans: [
    {
      name: '白嫖套餐',
      price: '¥0 / 月',
      traffic: '100 GB / 月',
      billing: ['月付'],
      speed: '200 Mbps',
      devices: '3 台',
      recommended: true,
    },
    {
      name: 'Go 套餐',
      price: '¥6 / 月',
      traffic: '不限流量',
      billing: ['月付'],
      speed: '不限速',
      devices: '3 台',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default rustyun;
