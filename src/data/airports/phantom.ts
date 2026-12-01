import type { Airport } from '../types';

const phantom: Airport = {
  slug: 'phantom',
  name: 'Phantom',
  tagline: '星座三档套餐，只能使用官方客户端',
  description: [
    'Phantom 按星座分三档：天蝎座 100 GB / 月、100 Mbps，月付 ¥1、年付 ¥12；水瓶座 300 GB / 月、300 Mbps，月付 ¥10、年付 ¥120；双子座 650 GB / 月、不限速，月付 ¥20、年付 ¥240。',
    '注意：Phantom 不支持 Clash、v2rayN、Shadowrocket 等第三方代理工具，也不能导入通用订阅，只能使用机场提供的官方客户端连接，购买前请确认自己的设备有对应客户端可用。',
  ],
  logo: '/images/airports/phantom.png',
  mark: { text: 'Ph', from: '#3b0764', to: '#a855f7' },
  category: 'paid',
  tags: ['低价', '官方客户端', '不限速'],
  site: 'https://pin.dianping.men/auth/register?code=MVbPlCQS',
  plans: [
    {
      name: '天蝎座',
      traffic: '100 GB / 月',
      price: '¥ 1 / 月 · ¥ 12 / 年',
      billing: ['月付', '年付'],
      speed: '100 Mbps',
    },
    {
      name: '水瓶座',
      traffic: '300 GB / 月',
      price: '¥ 10 / 月 · ¥ 120 / 年',
      billing: ['月付', '年付'],
      speed: '300 Mbps',
      recommended: true,
    },
    {
      name: '双子座',
      traffic: '650 GB / 月',
      price: '¥ 20 / 月 · ¥ 240 / 年',
      billing: ['月付', '年付'],
      speed: '不限速',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default phantom;
