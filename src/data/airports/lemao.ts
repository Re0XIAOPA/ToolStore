import type { Airport } from '../types';

const lemao: Airport = {
  slug: 'lemao',
  name: '乐猫机场',
  tagline: '赞助型机场，已无免费套餐',
  description: [
    '赞助型机场，放在免费机场分类里方便找到，但目前已经没有免费套餐，按赞助 / 付费方式使用。',
    '赞助后可使用不限速的赞助节点；另有永久套餐，提供 VIP 节点与每 10 分钟刷新一次的随机节点，一次性买断，适合当备用翻墙节点。',
    '官方注明：无退款，不会用机场的小白别买。跑测速、滥用等行为会被封 IP。',
  ],
  logo: '/images/airports/lemao.png',
  mark: { text: '🐱', from: '#f7971e', to: '#ffd200' },
  category: 'free',
  lines: [],
  tags: ['赞助型', '无免费套餐', '永久套餐', '请勿滥用'],
  site: 'https://a1.lemao888.top/#/register?code=yGMkVotY',
  plans: [
    {
      name: '赞助我们（赞助节点不限速）',
      price: '月付 ¥7 · 季付 ¥20 · 半年付 ¥35 · 年付 ¥60',
      billing: ['月付', '季付', '半年付', '年付'],
      speed: '不限速',
      recommended: true,
    },
    {
      name: '永久套餐（VIP + 随机刷新节点）',
      price: '一次性 ¥120',
      billing: ['一次性'],
      speed: '不限速',
    },
  ],
  planShots: [],
  reports: [],
  updated: '2026-12-01',
};

export default lemao;
