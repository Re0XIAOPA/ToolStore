/** 机场线路类型：一线大机场 / 专线 / 直连 / 中转 */
export type LineType = 'premium' | 'dedicated' | 'direct' | 'relay';

/** 客户端平台 */
export type Platform = 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS';

/** 图标兜底：没有 logo 时用字母色块 */
export interface Mark {
  text: string;
  from: string;
  to: string;
}

export interface AirportNode {
  /** 地区，如 香港、日本、美国 */
  region: string;
  /** 接入方式，如 IEPL 专线、中转、直连 */
  route: string;
  /** 倍率，如 1x */
  multiplier?: string;
}

/** 购买周期：月付 / 季付 / 半年付 / 年付 / 两年付 / 一次性 / 按量 */
export type BillingCycle = '月付' | '季付' | '半年付' | '年付' | '两年付' | '一次性' | '按量';

export interface AirportPlan {
  name: string;
  /** 流量额度，如 200 GB / 月 */
  traffic: string;
  /** 参考价格，如 ¥ 25 起 */
  price?: string;
  billing: BillingCycle[];
  /** 网络速率 */
  speed?: string;
  /** 支持设备数 */
  devices?: string;
  recommended?: boolean;
}

export interface Shot {
  src: string;
  alt: string;
}

/** 优惠码：只在确有官方优惠码时才写 */
export interface Promo {
  /** 优惠码本身，例如 NEW20 */
  code: string;
  /** 优惠说明，例如 首次下单 8 折 */
  note?: string;
  /** 有效期截止，YYYY-MM-DD 或自然语言，例如 2026-12-31 */
  until?: string;
}

export interface Airport {
  slug: string;
  name: string;
  /** 一句话定位，用于卡片与详情页副标题 */
  tagline: string;
  /** 机场说明，每条为一个自然段 */
  description: string[];
  logo?: string;
  mark: Mark;
  category: 'paid' | 'free';
  /** 线路类型，可多选；免费机场为 ['free'] */
  lines: LineType[];
  /** 站长推荐 */
  featured?: boolean;
  tags: string[];
  site?: string;
  /** 官方优惠码（没有就不要写这个字段） */
  promo?: Promo;
  /** 官方频道 */
  channel?: string;
  /** 官方群组 */
  group?: string;
  nodes: AirportNode[];
  protocols: string[];
  plans: AirportPlan[];
  /** 套餐截图 */
  planShots: Shot[];
  /** 测试报告 / 测速截图 */
  reports: Shot[];
  /** 最近校对的日期 */
  updated: string;
}

export interface ToolDownload {
  platform: Platform;
  /** 安装包格式：EXE、MSI、DMG、PKG、ZIP、APK、DEB、App Store */
  format: string;
  /** 安装包文件名 */
  file?: string;
  url: string;
  /** 商店标价，如 US$2.99；免费应用写“免费” */
  price?: string;
  /** 商店区域，目前 iOS 统一标注美区 */
  store?: 'us';
  /**
   * 可选：从 GitHub Release 产物里挑包用的正则片段。
   * 不填时按 platform + 文件名关键词自动匹配。
   */
  assetMatch?: string;
}

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logo?: string;
  mark: Mark;
  repo?: string;
  homepage?: string;
  license: 'open' | 'closed';
  version: string;
  /** 信息同步日期 */
  updated: string;
  downloads: ToolDownload[];
  highlights: string[];
  recommended?: boolean;
}

export interface NavItem {
  name: string;
  desc: string;
  url: string;
  logo?: string;
  mark: Mark;
  tags?: string[];
}

export interface NavCategory {
  id: string;
  title: string;
  subtitle: string;
  items: NavItem[];
}

export interface ChangelogEntry {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  items: string[];
  tags?: string[];
}
