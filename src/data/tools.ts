import { defineTools } from '../lib/auto';
import { sortByRankThenName } from '../lib/sort';
import type { Tool, Platform } from './types';

export const platformOrder: Platform[] = ['Windows', 'macOS', 'Linux', 'Android', 'iOS'];

/**
 * 人工维护的目录基线：只写文案、图标、仓库与平台清单，版本号和下载链接全部自动生成。
 *
 * 顺序不再取决于数组位置：写了 `rank`（数字越小越靠前）的算「常用」，排在最前；
 * 其余走 A-Z 自动排序（英文/数字在中文前面，中文按拼音），见 src/lib/sort.ts。
 */
export const tools: Tool[] = sortByRankThenName(
  defineTools([
  {
    slug: 'clash-verge',
    name: 'Clash Verge Rev',
    tagline: '跨平台 Mihomo 图形客户端',
    description:
      '基于 Tauri 构建的跨平台 Clash / Mihomo 客户端，界面现代、资源占用低。支持订阅管理、规则编辑、节点测速与系统代理，是桌面端最常用的图形客户端之一。',
    logo: '/images/tools/ClashVerge.png',
    mark: { text: 'CV', from: '#4b6cb7', to: '#182848' },
    repo: 'https://github.com/clash-verge-rev/clash-verge-rev',
    license: 'open',
    status: 'active',
    version: '{version}',
    rank: 1,
    recommended: true,
    highlights: ['Tauri 架构，安装包轻量', '支持 Clash / Mihomo 内核切换', '订阅、规则、测速一站式管理'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'clash-nyanpasu',
    name: 'Clash Nyanpasu',
    tagline: '带二次元基因的 Clash 客户端',
    description:
      '基于 Clash Verge 二次开发的桌面客户端，保留完整 Clash 功能的同时提供更丰富的主题与界面细节。适合喜欢折腾界面与自定义配置的用户。',
    logo: '/images/tools/ClashNyanpasu.png',
    mark: { text: 'CN', from: '#acb6e5', to: '#86fde8' },
    repo: 'https://github.com/libnyanpasu/clash-nyanpasu',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['多主题界面', '支持 Mihomo 内核', '订阅与规则可视化编辑'],
    downloads: [
      {
        platform: 'Windows',
        format: '7Z',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'mihomo-party',
    name: 'Mihomo Party',
    tagline: '开箱即用的 Mihomo 桌面客户端',
    description:
      '面向普通用户的 Mihomo 图形客户端，安装后即可导入订阅使用。内置内核管理与规则覆写，界面直观，适合不想手写配置的用户。',
    logo: '/images/tools/mihomoparty.png',
    mark: { text: 'MP', from: '#ff8a00', to: '#e52e71' },
    repo: 'https://github.com/mihomo-party-org/mihomo-party',
    license: 'open',
    status: 'active',
    version: '{version}',
    rank: 2,
    recommended: true,
    highlights: ['内置 Mihomo 内核', '一键导入订阅', '支持规则覆写与内核更新'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'PKG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'clash-meta',
    name: 'Clash Meta for Android',
    tagline: 'Android 上的 Clash 规则分流',
    description:
      'Android 平台的 Clash Meta 客户端，支持订阅导入、规则分流与 per-app 代理。界面简洁，长期维护，是安卓端常用的代理工具。',
    logo: '/images/tools/ClashMeta.png',
    mark: { text: 'CM', from: '#4facfe', to: '#00f2fe' },
    repo: 'https://github.com/MetaCubeX/ClashMetaForAndroid',
    license: 'open',
    status: 'active',
    version: '{version}',
    rank: 3,
    highlights: ['支持 Mihomo 内核', '分应用代理', '订阅与规则管理'],
    downloads: [
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    tagline: 'Flutter 打造的全平台客户端',
    description:
      '使用 Flutter 开发的多平台 Clash 客户端，一套界面覆盖 Windows、macOS、Linux 与 Android。支持订阅、规则与代理组管理，风格统一。',
    logo: '/images/tools/FlClash.png',
    mark: { text: 'F', from: '#00c6ff', to: '#0072ff' },
    repo: 'https://github.com/chen08209/FlClash',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['Flutter 跨平台 UI', '支持 Mihomo 内核', '多平台一致的交互'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    tagline: '多协议一键连接',
    description:
      '支持多种代理协议的全平台客户端，界面极简，导入订阅后即可连接。适合不想研究规则、只需要稳定上网的用户。',
    logo: '/images/tools/Hiddify.png',
    mark: { text: 'H', from: '#11998e', to: '#38ef7d' },
    repo: 'https://github.com/hiddify/hiddify-app',
    license: 'open',
    licenseSpdx: 'GPL-3.0',
    status: 'active',
    version: '{version}',
    recommended: true,
    highlights: ['多协议自动识别', '全平台覆盖', '一键连接与延迟测试'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'PKG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'karing',
    name: 'Karing',
    tagline: '轻量多协议客户端',
    description:
      '基于 Flutter 的跨平台客户端，支持多种协议与订阅格式。界面清爽，安装包体积小，覆盖桌面、Android 与 iOS。',
    logo: '/images/tools/Karing.png',
    mark: { text: 'K', from: '#5f2c82', to: '#49a09d' },
    repo: 'https://github.com/KaringX/karing',
    license: 'open',
    licenseSpdx: 'GPL-3.0',
    status: 'active',
    version: '{version}',
    highlights: ['轻量安装包', '多协议支持', '桌面与移动端统一体验'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/karing/id6472431552',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'clashmi',
    name: 'ClashMi',
    tagline: 'Karing 团队出品的 Clash 客户端',
    description:
      '由 Karing 团队开发的 Clash 系列客户端，复用相同的跨平台底座，强调订阅兼容与轻量体验。',
    logo: '/images/tools/ClashMi.png',
    mark: { text: 'CM', from: '#134e5e', to: '#71b280' },
    repo: 'https://github.com/KaringX/clashmi',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['Clash 订阅兼容', '跨平台覆盖', '轻量界面'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/clash-mi/id6744321968',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    tagline: 'Windows 上的经典 V2Ray 客户端',
    description:
      '老牌 Windows 客户端，支持 VMess、VLESS、Trojan、Shadowsocks 等多种协议。功能全面，适合愿意自行配置的高级用户。',
    logo: '/images/tools/v2rayN.png',
    mark: { text: 'VN', from: '#141e30', to: '#243b55' },
    repo: 'https://github.com/2dust/v2rayN',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['多协议支持', '订阅批量更新', '路由与分流规则'],
    downloads: [
      {
        platform: 'Windows',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    tagline: 'Android 端 V2Ray 客户端',
    description:
      'v2rayN 的 Android 版本，支持主流代理协议与订阅导入。界面简洁，是安卓端经典的 V2Ray 客户端。',
    logo: '/images/tools/v2rayN.png',
    mark: { text: 'VG', from: '#2c3e50', to: '#4ca1af' },
    repo: 'https://github.com/2dust/v2rayNG',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['多协议支持', '订阅导入', '分应用代理'],
    downloads: [
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    tagline: '通用代理平台与官方客户端',
    description:
      '通用代理核心 sing-box 的官方客户端家族，覆盖桌面、Android 与 iOS。配置以 JSON 为核心，协议支持最全。',
    logo: '/images/tools/SingBox.png',
    mark: { text: 'SB', from: '#654ea3', to: '#eaafc8' },
    repo: 'https://github.com/SagerNet/sing-box',
    license: 'open',
    licenseSpdx: 'GPL-3.0',
    status: 'active',
    version: '{version}',
    highlights: ['协议覆盖最全', '官方多平台客户端', 'JSON 配置，可深度定制'],
    downloads: [
      {
        platform: 'Windows',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'PKG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'gui-for-singbox',
    name: 'GUI.for.SingBox',
    tagline: 'sing-box 的桌面图形壳',
    description:
      '为 sing-box 核心提供图形界面的桌面客户端，支持订阅、配置生成与内核管理。适合想用 sing-box 但不想手写 JSON 的用户。',
    logo: '/images/tools/SingBox.png',
    mark: { text: 'GS', from: '#4568dc', to: '#b06ab3' },
    repo: 'https://github.com/GUI-for-Cores/GUI.for.SingBox',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['图形化生成配置', '订阅管理', '内核自动更新'],
    downloads: [
      {
        platform: 'Windows',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'gui-for-clash',
    name: 'GUI.for.Clash',
    tagline: 'Clash 核心的桌面图形壳',
    description:
      '同一团队为 Clash 核心提供的图形客户端，界面与 GUI.for.SingBox 保持一致，支持订阅与配置管理。',
    logo: '/images/tools/SingBox.png',
    mark: { text: 'GC', from: '#3a1c71', to: '#d76d77' },
    repo: 'https://github.com/GUI-for-Cores/GUI.for.Clash',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['Clash 订阅管理', '桌面端图形配置', '内核更新'],
    downloads: [
      {
        platform: 'Windows',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'ZIP',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'nekobox',
    name: 'NekoBox',
    tagline: 'Android 多协议代理工具',
    description:
      'Android 平台的多协议客户端，支持 sing-box 配置与订阅。功能齐全，适合需要灵活切换协议的用户。',
    logo: '/images/tools/NekoBox.png',
    mark: { text: 'NB', from: '#ff758c', to: '#ff7eb3' },
    repo: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    license: 'open',
    licenseSpdx: 'GPL-3.0',
    status: 'active',
    version: '{version}',
    highlights: ['sing-box 内核', '多协议订阅', '分应用代理'],
    downloads: [
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'surfboard',
    name: 'Surfboard',
    tagline: 'Android 上的规则分流客户端',
    description:
      'Android 平台的闭源代理客户端，支持 Clash 配置格式与规则分流。界面简洁，长期维护。',
    logo: '/images/tools/Surfboard.png',
    mark: { text: 'S', from: '#1e3c72', to: '#2a5298' },
    repo: 'https://github.com/getsurfboard/surfboard',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['Clash 配置兼容', '规则分流', '轻量省电'],
    downloads: [
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'v2rayu',
    name: 'V2rayU',
    tagline: 'macOS 菜单栏 V2Ray 客户端',
    description:
      'macOS 平台的 V2Ray 客户端，常驻菜单栏，支持订阅与多种协议。适合偏好轻量菜单栏工具的用户。',
    logo: '/images/tools/V2rayU.png',
    mark: { text: 'VU', from: '#485563', to: '#29323c' },
    repo: 'https://github.com/yanue/V2rayU',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['菜单栏常驻', '多协议支持', '订阅导入'],
    downloads: [
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    tagline: 'iOS 上最常用的规则代理',
    description:
      'iOS / iPadOS 平台的规则代理客户端，支持多种协议与订阅导入，可按规则自动分流。App Store 美区 US$2.99 买断。',
    logo: '/images/tools/Shadowrocket.png',
    mark: { text: 'SR', from: '#141e30', to: '#243b55' },
    homepage: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    license: 'closed',
    status: 'active',
    version: '{version}',
    rank: 4,
    recommended: true,
    highlights: ['规则自动分流', '多协议支持', 'iCloud 同步配置'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X',
    tagline: 'iOS 规则代理与重写工具',
    description:
      'iOS 平台功能强大的代理客户端，除代理外还提供 URL 重写、脚本与 MitM 能力。适合进阶用户。App Store 美区 US$9.99 买断。',
    logo: '/images/tools/QuantumultX.png',
    mark: { text: 'QX', from: '#42275a', to: '#734b6d' },
    homepage: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['规则分流', 'URL 重写与脚本', '策略组管理'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'surge',
    name: 'Surge 5',
    tagline: 'iOS / macOS 网络调试与代理',
    description:
      '老牌网络调试工具，支持规则代理、抓包与模块化配置。iOS 免费下载，高级功能通过内购解锁。',
    logo: '/images/tools/Surge5.png',
    mark: { text: 'SG', from: '#8e2de2', to: '#4a00e0' },
    homepage: 'https://apps.apple.com/us/app/surge-5/id1442620678',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['规则代理', '抓包与调试', '模块化配置'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/surge-5/id1442620678',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'stash',
    name: 'Stash',
    tagline: 'iOS 规则代理客户端',
    description:
      'iOS 平台的规则代理工具，兼容 Clash 配置，界面现代。App Store 美区 US$5.99 买断。',
    logo: '/images/tools/Stash.png',
    mark: { text: 'ST', from: '#232526', to: '#414345' },
    homepage: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['Clash 配置兼容', '规则分流', '现代化界面'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'streisand',
    name: 'Streisand',
    tagline: 'iOS 多协议客户端',
    description:
      'iOS 平台的多协议代理客户端，支持订阅导入与规则分流，免费下载使用。',
    logo: '/images/tools/Streisand.png',
    mark: { text: 'SS', from: '#7f7fd5', to: '#91eae4' },
    homepage: 'https://apps.apple.com/us/app/streisand/id6450534064',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['多协议支持', '订阅导入', '免费使用'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/streisand/id6450534064',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'v2box',
    name: 'V2Box',
    tagline: '移动端 V2Ray 客户端',
    description:
      'V2Ray 协议的移动端客户端，同时上架 Google Play 与 App Store。界面简单，导入订阅即可使用。',
    logo: '/images/tools/V2Box.png',
    mark: { text: 'VB', from: '#4776e6', to: '#8e54e9' },
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['Android / iOS 双端', '订阅导入', '轻量简洁'],
    downloads: [
      {
        platform: 'Android',
        format: 'Play Store',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/v2box-v2ray-client/id6446814690',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'oneclick',
    name: 'OneClick',
    tagline: 'iOS 一键连接工具',
    description:
      '面向新手的 iOS 代理客户端，主打一键连接与订阅导入，免费下载。',
    logo: '/images/tools/OneClick.png',
    mark: { text: 'OC', from: '#ff9966', to: '#ff5e62' },
    homepage: 'https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['一键连接', '订阅导入', '免费使用'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'npv-tunnel',
    name: 'NPV Tunnel',
    tagline: 'iOS 轻量隧道客户端',
    description:
      'iOS 平台的轻量代理客户端，支持订阅导入，适合只需要基础连接能力的用户。',
    logo: '/images/tools/NpvTunnel.png',
    mark: { text: 'NP', from: '#c33764', to: '#1d2671' },
    homepage: 'https://apps.apple.com/us/app/npv-tunnel/id1629465476',
    license: 'closed',
    status: 'active',
    version: '{version}',
    highlights: ['轻量连接', '订阅导入', '免费使用'],
    downloads: [
      {
        platform: 'iOS',
        format: 'App Store',
        store: 'us',
        url: 'https://apps.apple.com/us/app/npv-tunnel/id1629465476',
        price: '{price}',
      },
    ],
  },
  {
    slug: 'bettbox',
    name: 'Bettbox',
    tagline: 'Mihomo 内核的多平台网络工具箱',
    description:
      '基于 Mihomo 内核的多平台客户端，名字取自 Better Network Toolbox。权限引导、TUN 与托管分流都做成了开箱即用，桌面端原生支持 ARM64，移动端做了低功耗适配；内置网络与 DNS 分流调试工具、首页小组件和可视化参数调节。代码开源、无广告、不收集数据，Windows 版带 OV 代码签名。',
    logo: '/images/tools/Bettbox.png',
    mark: { text: 'BB', from: '#2b3a55', to: '#6c8ebf' },
    repo: 'https://github.com/appshubcc/Bettbox',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['Mihomo 内核，开箱即用', 'Windows / macOS / Linux / Android 全平台', '内置 DNS 调试与分流工具', '开源无广告，不收集数据'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
  ])
);

export function getTool(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

/** 工具支持的平台集合 */
export function toolPlatforms(tool: Tool): Platform[] {
  const set = new Set(tool.downloads.map((download) => download.platform));
  return platformOrder.filter((platform) => set.has(platform));
}


