import type { ChangelogEntry } from './types';

export const changelog: ChangelogEntry[] = [
  {
    date: '2026-11-30',
    title: '全站重构：Astro + TypeScript',
    tags: ['重构', '设计'],
    items: [
      '技术栈从 Docusaurus 迁移到 Astro 5 + TypeScript，全站静态输出，首屏不再依赖客户端渲染。',
      '采用 Apple 设计语言重做视觉：中性色背景、圆角卡片、SF 字体栈与克制的层次阴影。',
      '机场详情新增套餐表格、套餐截图折叠、节点与协议清单、测试报告图区。',
      '新增 TAG、游隼云、kuromis、Ronancat、kitty 五个机场，并移除已关闭的机场条目。',
      'iOS 客户端补充美区 App Store 价格标注，并说明 Apple 按 IP / 账号地区跳转的规则。',
      '客户端详情按平台列出安装包，支持 Windows（EXE）、macOS（DMG）、Android（APK）等格式标注。',
    ],
  },
  {
    date: '2026-11-21',
    title: '客户端版本同步',
    tags: ['工具', '版本'],
    items: [
      '新增 ClashMi、Karing 两个跨平台客户端。',
      '同步 v2rayN v7.25.6、sing-box v1.14.6、Clash Verge Rev v2.5.10 下载地址。',
      'iOS 客户端补充 App Store 价格标注。',
    ],
  },
  {
    date: '2026-11-04',
    title: '机场套餐信息改版',
    tags: ['机场', '内容'],
    items: [
      '套餐支持多购买周期：月付、季付、半年付、年付、一次性与按量。',
      '补充网络速率与支持设备数字段。',
      '套餐截图改为折叠展示，长图不再撑开页面。',
    ],
  },
  {
    date: '2026-10-20',
    title: '网址导航新增「网络监控」分类',
    tags: ['导航'],
    items: [
      '收录 Cloudflare、GitHub、AWS、Telegram 等服务的官方状态页。',
      '导航页支持按分类筛选与关键词搜索。',
    ],
  },
  {
    date: '2026-09-12',
    title: '更新日志页面上线',
    tags: ['站点'],
    items: ['以年月日时间线记录站点与内容的每次变动。', '新增免费机场说明与使用提醒。'],
  },
  {
    date: '2026-08-01',
    title: '代理工具详情页支持按平台展示',
    tags: ['工具'],
    items: [
      '每个客户端按 Windows / macOS / Linux / Android / iOS 分组展示安装包。',
      '标注安装包格式与文件名，方便核对下载内容。',
    ],
  },
];
