import type { Airport } from '../types';

const lemao: Airport = {
  slug: 'lemao',
  name: '乐猫机场',
  tagline: '免费节点，请勿测速刷流量',
  description: [
    '跑测速和滥用会封用户 IP。免费节点是给大伙正常翻墙用的，不是拿来 24 小时跑 SpeedTest 刷流量。',
    '资源有限，一起珍惜，才有良好的白嫖环境。需进官方频道或群组获取优惠码。',
  ],
  mark: { text: '🐱', from: '#f7971e', to: '#ffd200' },
  category: 'free',
  lines: [],
  tags: ['免费', '需优惠码', '请勿滥用'],
  site: 'https://a1.lemao888.top/#/register?code=T2NQkPvx',
  nodes: [{ code: 'HK', region: '香港', route: '共享中转', multiplier: '1x' }],
  protocols: ['Shadowsocks', 'VMess'],
  plans: [
    {
      name: '免费套餐',
      traffic: '以官网公告为准',
      billing: ['一次性'],
      speed: '共享带宽',
      devices: '1 台',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-11-30',
};

export default lemao;
