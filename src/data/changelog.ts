import type { ChangelogEntry } from './types';

export const changelog: ChangelogEntry[] = [
  {
    date: '2026-12-01',
    title: '品牌图标换新 · 版本自动同步',
    tags: ['站点', '工具'],
    items: [
      '页头与页脚换成与 favicon 同源的新图标：圆角磁贴 + 青蓝渐变 + 白色标记。',
      '机场与网址导航的图标改为固定圆角裁切框，任何形状的原图都会落进同一个圆角里。',
      '客户端版本与安装包改为每 2 小时自动轮询 GitHub Releases，串行请求 + ETag + 限流保护，默认上限 50 个仓库。',
      '「最近更新」改为跟着软件自身的发布日走（GitHub Release 发布日 / App Store 上架日），不再写死；没有发布信息的才回落到手填日期。',
      '开源协议自动从仓库读取并显示，如「开源 · GPL-3.0」；闭源条目不显示协议。LICENSE 带附加条款、GitHub 给不出 SPDX 的少数项目（sing-box、nekobox、karing、hiddify）在配置里手写覆盖。',
      '工具卡片只给付费条目标价格，去掉重复的「iOS US$」前缀；详情页「项目信息」新增价格与地区（美区）两行。',
      '详情页标签精简为版本、开源 / 闭源、付费价格三类，不再逐个平台贴 chip。',
      '机场列表新增「优惠年付」筛选：人工判定（性价比 + 年付），当前收录顶级机场、游隼云两家。',
      '机场数据支持省字段：`category`、`updated`、无 logo 时的字母块配色都会自动补齐，配置新机场更省事。',
      '没有匹配的安装包时，「直接下载」改为平滑滚动到下载区，地址栏不再出现 #downloads。',
      '页脚技术栈标注更新为 Cloudflare。',
    ],
  },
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
