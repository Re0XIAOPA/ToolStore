import type { Airport } from '../../types';

const baipiao: Airport = {
  slug: 'baipiao',
  name: '白嫖机场',
  tagline: '免费机场，需在频道领取优惠码',
  description: [
    '免费机场，注册后需要在官方频道或群组获取优惠码才能开通。适合临时应急与轻量使用。',
    '免费资源不稳定是常态，不建议存放重要账号或长期依赖。',
  ],
  mark: { text: '✨', from: '#f6d365', to: '#fda085' },
  category: 'free',
  lines: [],
  tags: ['免费', '需优惠码'],
  site: 'https://xn--mesv7f5toqlp.ink/#/register?code=UesQ8MMb',
  nodes: [{ code: 'HK', region: '香港', route: '共享直连', multiplier: '1x' }],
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
  goneNote: '2026-12-04 检查时发现已停止运营，官网与订阅失效，免费套餐不再发放。',
  updated: '2025-08-19',
};

export default baipiao;
