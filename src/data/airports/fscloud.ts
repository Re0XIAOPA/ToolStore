import type { Airport } from '../types';

const fscloud: Airport = {
  slug: 'fscloud',
  name: 'FSCloud',
  tagline: '家宽速度，万人群聊在用',
  description: [
    '家宽速度、万人群聊使用，秒开 4K，可直接访问。流量档位分为小份、中份、大份，支持季付、半年付、年付与三年付，另有按量付费可选。',
    '不限制设备数量与最高网速，全部节点可用，主流流媒体解锁，适合家庭与小型团队共用。',
  ],
  logo: '/images/airports/FSCloud.png',
  mark: { text: 'FS', from: '#0f2027', to: '#2c5364' },
  category: 'paid',
  lines: ['direct'],
  tags: ['稳定', '高速', '性价比', '家宽'],
  site: 'https://dash.fscloud.homes/#/register?code=LQF59pkU',
  nodes: [
    { code: 'HK', region: '香港', route: '直连', multiplier: '1x' },
    { code: 'JP', region: '日本', route: '直连', multiplier: '1x' },
    { code: 'SG', region: '新加坡', route: '直连', multiplier: '1x' },
    { code: 'US', region: '美国', route: '直连', multiplier: '1x' },
  ],
  protocols: ['Hysteria2', 'VLESS Reality', 'Trojan'],
  plans: [
    {
      name: '小份套餐',
      traffic: '100 GB',
      price: '¥ 1.08 / 月起',
      billing: ['年付', '一次性'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: '中份套餐',
      traffic: '350 GB',
      price: '¥ 3.33 / 月起',
      billing: ['季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
      recommended: true,
    },
    {
      name: '大份套餐',
      traffic: '1200 GB',
      price: '按周期折算',
      billing: ['季付', '半年付', '年付'],
      speed: '不限速',
      devices: '不限制',
    },
    {
      name: '按量付费',
      traffic: '按实际用量',
      billing: ['按量'],
      speed: '不限速',
      devices: '不限制',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/fscloud-1.png', alt: 'FSCloud 中份套餐 350GB 价格与权益' },
    { src: '/images/airports-imgs/fscloud-2.png', alt: 'FSCloud 小份套餐 100GB 价格' },
    { src: '/images/airports-imgs/fscloud-3.png', alt: 'FSCloud 套餐页面截图' },
  ],
  reports: [],
  gallery: {
    shots: [
      { src: '/images/airports-imgs/fscloud-1.png', alt: '官网首页' },
      { src: '/images/airports-imgs/fscloud-2.png', alt: '套餐列表' },
      { src: '/images/airports-imgs/fscloud-3.png', alt: '用户后台' },
      { src: '/images/airports-imgs/mitce-1.png', alt: '视频预览测试', video: '/images/airports-imgs/mitce-1.png', poster: '/images/airports-imgs/mitce-1.png' },
    ],
  },

  updated: '2026-11-30',
};

export default fscloud;

