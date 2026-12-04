import type { Airport } from '../types';

const yuntu: Airport = {
  slug: 'yuntu',
  name: '云图机场',
  tagline: '金融级专线，三网入口可自选',
  description: [
    '云图机场走金融级专线，岚图 / 梦图 / 星图三档月付 150G–600G，另有 100G、200G 一次性流量包。全节点 1 倍率，同时在线 5 台设备，解锁 ChatGPT、Netflix、TikTok 等流媒体与原生 IP。',
    '新上线「接入点更换」：可以按本地宽带（电信 / 移动 / 联通）给节点单独切换入口，保存设置后重新导入订阅即可生效，节点名称、端口与协议参数都不变。',
    '使用上有两条硬规矩：订阅链接禁止公开分享，BT、磁力等 P2P 下载一律封号；虚拟商品售出不退款。',
  ],
  logo: '/images/airports/yuntu.png',
  mark: { text: '云', from: '#0ea5e9', to: '#1e3a8a' },
  category: 'paid',
  lines: ['dedicated'],
  tags: ['金融专线', '三网优化', '流媒体', '原生 IP'],
  site: 'https://super.yuntujc.cc/#/register?code=wBoypFE0',
  group: 'https://t.me/yuntuvpn',
  promos: [
    { name: '开业 88 折', code: 'yt88', note: '全场套餐通用 · 开业限时' },
  ],
  plans: [
    {
      name: '岚图 150G',
      traffic: '150 GB / 月',
      price: '¥ 20 / 月 · ¥ 60.25 / 季 · ¥ 120 / 半年 · ¥ 240 / 年 · ¥ 480 / 两年 · ¥ 675 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
      recommended: true,
    },
    {
      name: '梦图 300G',
      traffic: '300 GB / 月',
      price: '¥ 40 / 月 · ¥ 120.65 / 季 · ¥ 264.60 / 半年 · ¥ 499.80 / 年 · ¥ 940.80 / 两年 · ¥ 1323 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
    },
    {
      name: '星图 600G',
      traffic: '600 GB / 月',
      price: '¥ 79 / 月 · ¥ 282.15 / 季 · ¥ 534.60 / 半年 · ¥ 1009.80 / 年 · ¥ 1900.80 / 两年 · ¥ 2673 / 三年',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      devices: '5 台',
    },
    {
      name: '100G 不限时',
      traffic: '100 GB / 一次性',
      price: '¥ 78 / 一次性',
      billing: ['一次性'],
      devices: '5 台',
    },
    {
      name: '200G 不限时',
      traffic: '200 GB / 一次性',
      price: '¥ 159 / 一次性',
      billing: ['一次性'],
      devices: '5 台',
    },
  ],
};

export default yuntu;
