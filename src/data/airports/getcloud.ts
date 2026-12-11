import type { Airport } from '../types';

const getcloud: Airport = {
  slug: 'getcloud',
  name: 'GetCloud',
  tagline: '三档专线 200–500 Mbps，季付 ¥357 起',
  description: [
    'GetCloud 是一家专线机场，套餐按线路质量分三档：基础专线、优质专线、精品专线，分别对应 15 个基础节点、15 个优质节点和覆盖五大洲的 29 个节点，带宽依次为 200 / 300 / 500 Mbps。',
    '流量都是 230–270 GB、每 30 天重置，季付按 90 天计费，实付单价约 ¥0.51–0.52/G。年付 360 天的流量额度会比季付略高：基础档 280 GB、优质档 320 GB、精品档 360 GB。',
    '三档都带在线 IP 与并发连接数限制：基础 3 个 IP / 300 连接，优质 4 个 IP / 800 连接，精品 5 个 IP / 1500 连接。精品档另标了 SLA 专线高可用与智能负载均衡，优质档和精品档都写明全球流媒体 + AI 解锁。',
  ],
  logo: '/images/airports/getcloud.png',
  mark: { text: 'GC', from: '#1d976c', to: '#0b6e52' },
  category: 'paid',
  lines: ['dedicated'],
  rank: 15,
  tags: ['专线机场', '三档套餐', '流媒体解锁', 'AI 解锁', '智能负载均衡'],
  aliases: ['WgetCloud', 'getcloud'],
  site: 'https://invite.wgetcloud.ltd/auth/register?code=lVCZPL',
  plans: [
    {
      name: '基础专线服务',
      traffic: '230 GB / 30 天',
      price: '¥ 119 / 月 · 季付 ¥ 357',
      billing: ['月付', '季付', '年付'],
      prices: [
        { cycle: '月付', price: '¥ 119' },
        { cycle: '季付', price: '¥ 357' },
        { cycle: '年付', price: '¥ 1,188' },
      ],
      speed: '200 Mbps',
      devices: '3 个在线 IP',
      nodes: '15 个基础节点',
    },
    {
      name: '优质专线服务',
      traffic: '250 GB / 30 天',
      price: '¥ 129 / 月 · 季付 ¥ 387',
      billing: ['月付', '季付', '年付'],
      prices: [
        { cycle: '月付', price: '¥ 129' },
        { cycle: '季付', price: '¥ 387' },
        { cycle: '年付', price: '¥ 1,308' },
      ],
      speed: '300 Mbps',
      devices: '4 个在线 IP',
      nodes: '15 个优质节点',
      recommended: true,
    },
    {
      name: '精品专线服务',
      traffic: '270 GB / 30 天',
      price: '¥ 139 / 月 · 季付 ¥ 417',
      billing: ['月付', '季付', '年付'],
      prices: [
        { cycle: '月付', price: '¥ 139' },
        { cycle: '季付', price: '¥ 417' },
        { cycle: '年付', price: '¥ 1,428' },
      ],
      speed: '500 Mbps',
      devices: '5 个在线 IP',
      nodes: '29 节点 · 覆盖五大洲',
    },
  ],
  updated: '2026-12-11',
};

export default getcloud;
