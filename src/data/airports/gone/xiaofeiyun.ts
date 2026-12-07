import type { Airport } from '../../types';

const xiaofeiyun: Airport = {
  slug: 'xiaofeiyun',
  name: '小飞云',
  tagline: '免费机场服务',
  description: [
    '免费机场服务，需要在官方频道或群组获取优惠码。节点数量有限，适合临时使用。',
  ],
  mark: { text: '☁️', from: '#89f7fe', to: '#66a6ff' },
  category: 'free',
  lines: [],
  tags: ['免费', '需优惠码'],
  site: 'https://xiaofeiyun.sylu.cc/#/register?code=Z97M4hgx',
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
  archivedAt: '2026-12-04',
  goneNote: '2026-12-04 检查时发现已停止运营，官网与订阅失效，免费节点全部下线。',
  updated: '2025-04-09',
};

export default xiaofeiyun;
