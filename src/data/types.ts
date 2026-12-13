import type { FeedbackMode } from './feedback';

/** 机场线路类型：专线 / 中转 / 直连（每个机场只取一种主线路） */
export type LineType = 'dedicated' | 'relay' | 'direct';

/** 客户端平台 */
export type Platform = 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS' | 'HarmonyOS';

/** 图标兜底：没有 logo 时用字母色块 */
export interface Mark {
  text: string;
  from: string;
  to: string;
}

/** 机场运营状态：active 正常营业；gone 已停止运营（跑路） */
export type AirportStatus = 'active' | 'gone';

export interface AirportNode {
  /** ISO 3166-1 alpha-2 地区代码，如 HK / JP / US，大小写不限；不写则不显示国旗 */
  code?: string;
  /** 该地区这一类节点有多少条，如 23；不写按 1 条处理 */
  count?: number;
  /** 地区名称，如 香港、日本、美国（必填，是这一行的主信息） */
  region: string;
  /** 接入方式，如 IEPL 专线、中转、直连 */
  route?: string;
  /** 该线路使用的协议，如 Hysteria2、VLESS | XTLS-RPRX-VISION；不写则不显示协议列 */
  protocol?: string;
  /** 倍率，如 1x；不写则页面按 1x 显示 */
  multiplier?: string;
}

/** 购买周期：月付 / 季付 / 半年付 / 年付 / 两年付 / 三年付 / 一次性 / 按量 */
export type BillingCycle = '月付' | '季付' | '半年付' | '年付' | '两年付' | '三年付' | '一次性' | '按量';

export interface AirportPlan {
  /** 套餐名称，必填 */
  name: string;
  /** 流量额度，如 200 GB / 月 */
  traffic?: string;
  /** 参考价格，如 ¥ 25 起 */
  price?: string;
  /** 支持的购买周期；不写则页面不显示「购买方式」这一格 */
  billing?: BillingCycle[];
  /** 网络速率 */
  speed?: string;
  /** 支持设备数 */
  devices?: string;
  /** 分周期价格，如 [{ cycle: '月付', price: '¥ 16.90' }]；写了就在「购买方式」里带上各周期价 */
  prices?: Array<{ cycle: BillingCycle; price: string }>;
  /** 这一档的节点概况，如 65 节点 · 23 个地区；写不写都行 */
  nodes?: string;
  /** 是否标「推荐」 */
  recommended?: boolean;
}

export interface Shot {
  /** 图片路径，必填 */
  src: string;
  /** 图片说明，可选 */
  alt?: string;
}

/** 优惠码无限期写法：end: 'forever'（推荐）；'9999-12-31' 为兼容旧数据的等价写法 */
export const FOREVER_END = 'forever';

/** 兼容旧哨兵：9999-12-31 也视为无限期 */
const LEGACY_FOREVER_END = '9999-12-31';

/** 判断 end / until 是否写了无限期（支持 forever，以及旧写法 9999-12-31 带时分秒） */
export const isForeverEnd = (value?: string) => {
  const v = value?.trim().toLowerCase();
  return v === FOREVER_END || Boolean(v?.slice(0, 10) === LEGACY_FOREVER_END);
};

/** 优惠码：只在确有官方优惠码时才写 */
export interface Promo {
  /** 优惠码名称，例如「8 折优惠码」「新用户首单 9 折」；不写则只显示 code */
  name?: string;
  /** 优惠码本身，例如 NEW20 */
  code: string;
  /** 优惠说明，例如 首次下单 8 折 */
  note?: string;
  /** 生效开始，YYYY-MM-DD 或 YYYY-MM-DD HH:mm；不写表示立即生效 */
  start?: string;
  /**
   * 失效时间，YYYY-MM-DD 或 YYYY-MM-DD HH:mm；只写日期时按当天 23:59:59 失效。
   * 写 'forever' 表示无限期：页面显示「无限期」，不会过期、也不会被判定为已过期。
   * （旧数据里的 '9999-12-31' 效果相同，新数据统一写 'forever'。）
   * 完全不写则同样不过期，但页面不显示任何有效期字样。
   */
  end?: string;
  /**
   * 旧字段，只是 end 的别名（历史数据用）：写了 end 就以 end 为准，没写 end 时按 until 当失效时间。
   * 例：until: '2026-12-31' 与 end: '2026-12-31' 完全等价。
   * 新数据统一写 end；也不要写 until: 'forever'，无限期请用 end: 'forever'。
   */
  until?: string;
}

/** 页面 / 软件截图条目：图片、动图（gif/webp）或视频 */
export interface GalleryShot {
  /** 图片地址；视频条目也要写，作为封面兜底 */
  src: string;
  /** 视频文件地址（mp4 / webm），写了就按视频渲染 */
  video?: string;
  /** 视频封面（不写则用 src） */
  poster?: string;
  /** 无障碍说明 */
  alt?: string;
  /** 分类截图时归属的系统或设备：Windows / macOS / iOS / iphone / ipad / appletv */
  platform?: string;
}

/** 页面截图区块（App Store 式预览），整体可选 */
export interface Gallery {
  /** row = 综合截图（不分系统，一行）；platform = 按系统分组 */
  layout?: 'row' | 'platform';
  /** true = 按访问设备只显示对应系统的截图；默认 false，全部显示 */
  autoPlatform?: boolean;
  shots: GalleryShot[];
}

export interface Airport {
  /** URL 片段，必填，如 naixi → /airports/naixi */
  slug: string;
  /** 中文名称，必填 */
  name: string;
  /** 一句话定位，用于卡片与详情页副标题；不写就不显示 */
  tagline?: string;
  /** 机场说明，每条为一个自然段；不写整段说明与卡片摘要都不显示 */
  description?: string[];
  /** 官方图标；不写则用 mark 渐变字母块 */
  logo?: string;
  /** 别名 / 前身 / 英文品牌名，只参与站内搜索（如 GetCloud 的 WgetCloud、Apex 的「五毛节点」） */
  aliases?: string[];
  /** 图标兜底（字母 + 渐变色）；有 logo 时可不写，无 logo 时必填 */
  mark?: Mark;
  /** 机场分类；放在 paid/free 数组里时可以省略，加载时按所在数组补默认值 */
  category?: 'paid' | 'free';
  /** 线路类型，只写一种：专线 / 中转 / 直连；不写则详情页只显示「付费机场 / 免费机场」 */
  lines?: LineType[];
  /** 站长推荐 */
  featured?: boolean;
  /**
   * 常规/常驻标记：机场名后面挂「常规」徽章，卡片边框走青绿。
   * 只是标记，随时可以关掉；排序权重最高（常规 > 热门 > 普通）。
   */
  regular?: boolean;
  /** 首页「本期值得看」顺序：数字越小越靠前；有 featured 的也会进这块，不写 showcase 的排在后面 */
  showcase?: number;
  /**
   * 手写序号：列表里谁是 1、谁是 2 就写 1、2、3，数字越小越靠前。
   * 不写则按「更新时间」倒序（常规 > 热门 > 普通 的分组不变），见 src/lib/sort.ts。
   */
  rank?: number;
  /**
   * 特惠年付：站长人工判定（年付折合月价明显划算），不做自动识别。
   * 满足「性价比 + 年付」两条才开，宁缺勿滥。
   */
  deal?: boolean;
  /** 特惠年付的依据，一句话，如「年付 ¥15.6/月 · 200G」 */
  dealNote?: string;
  /**
   * 运营状态：不写 = 正常营业；'gone' = 已跑路。
   * 新归档请把文件放进 src/data/airports/gone/，主索引会自动补 'gone'，不用手写这个字段。
   */
  status?: AirportStatus;
  /**
   * 跑路说明，已跑路时必填：
   * 一句话写清发生了什么，如「2026-12-04 检查时发现官网失联，订阅全部失效，站长失联」。
   * 写「检查发现」的日期，不要倒推一个「停止运营」的月份。
   */
  /**
   * 归档时间，YYYY-MM-DD：机场跑路就等于归档，放 ./airports/gone/ 的条目必须写。
   * /archive 按这个日期倒序排，没写会显示「归档时间待补」。
   */
  archivedAt?: string;
  /** 跑路说明，已跑路时必填：一句话写清发生了什么，写「检查发现」的日期。 */
  goneNote?: string;
  /** 标签；不写则不显示标签行（站长推荐另由 featured 控制） */
  tags?: string[];
  site?: string;
  /** 官方优惠码（单个；没有就不要写这个字段） */
  promo?: Promo;
  /** 官方优惠码（多个，可写名称与有效期；与 promo 可以同时写，页面会合并展示） */
  promos?: Promo[];
  /** 官方频道 */
  channel?: string;
  /** 官方群组 */
  group?: string;
  /** 节点列表；不写则不显示「节点与线路」与「节点」信息 */
  nodes?: AirportNode[];
  /** 支持协议；不写则不显示协议相关信息 */
  protocols?: string[];
  /** 套餐列表；不写则不显示「套餐信息」 */
  plans?: AirportPlan[];
  /** 套餐截图 */
  planShots?: Shot[];
  /** 测试报告 / 测速截图 */
  reports?: Shot[];
  /** 页面截图（机场官网 / 用户后台长什么样），可选 */
  gallery?: Gallery;
  /**
   * 最近校对时间。可以精确到秒：`2026-12-01 12:00:06`（页面只显示日期，秒只用来排序）。
   * 不写则用全站默认日期。
   */
  updated?: string;
  /**
   * 反馈区形态：不写 = 评论 + 表情都开。
   * 可写 both / comments-only / reactions-only / none（列表见 src/data/feedback.ts）。
   */
  feedback?: FeedbackMode;
}

export interface ToolDownload {
  platform: Platform;
  /** 安装包格式：EXE、MSI、DMG、PKG、ZIP、APK、DEB、App Store；自动挑包后会被产物后缀覆盖 */
  format: string;
  /** 安装包文件名：由 Releases 快照生成，手写只作兜底 */
  file?: string;
  /**
   * 下载地址。GitHub 平台的链接由 Releases 快照在构建时生成，手写会变旧，建议不写；
   * iOS 商店条目必须手写商店页地址（脚本会解析里面的 id 去查版本与价格）。
   */
  url?: string;
  /** 商店标价，如 US$2.99；iOS 由 App Store 自动回填，手写只作兜底 */
  price?: string;
  /** 商店区域，目前 iOS 统一标注美区 */
  store?: 'us';
  /**
   * 可选：从 GitHub Release 产物里挑包用的正则片段。
   * 不填时按 platform + 文件名关键词自动匹配。
   */
  assetMatch?: string;
}

/** 客户端维护状态 */
export type ToolStatus = 'active' | 'stopped';

/** 工具类目：客户端（默认）/ 路由器插件 / 控制面板 / 鸿蒙客户端 */
export type ToolCategory = 'client' | 'router' | 'dashboard' | 'harmony';

export interface Tool {
  slug: string;
  name: string;
  tagline?: string;
  /** 代理内核，如 Mihomo / sing-box / Xray；闭源自研的写「自有内核」；不写则不显示 */
  core?: string;
  description?: string;
  logo?: string;
  mark?: Mark;
  repo?: string;
  homepage?: string;
  license: 'open' | 'closed';
  /** 类目，不写就是客户端；路由器插件 / 控制面板没有安装包，只有项目入口 */
  category?: ToolCategory;
  /** 支持电视端（tvOS / Android TV）：列表里会被「电视端」类目收进去 */
  tv?: boolean;
  /** 开源协议标识，如 MIT / GPL-3.0 / Apache-2.0；由 GitHub 仓库自动获取，闭源为空 */
  licenseSpdx?: string;
  /** 维护状态，默认维护中；停更的写 'stopped'，卡片与详情页会标注 */
  status?: ToolStatus;
  /** 版本号：由 Releases 快照 / App Store 自动写入，手写只作兜底 */
  version?: string;
  /** 信息同步日期 */
  updated: string;
  /**
   * 归档时间，YYYY-MM-DD：填了就是已归档（不再在 /tools 列表出现，只在 /archive 汇总）。
   * 页面会停用下载与评论，只保留存档信息。
   */
  archivedAt?: string;
  /** 归档原因，一句话 */
  archiveNote?: string;
  /** 软件截图，可选 */
  gallery?: Gallery;
  downloads: ToolDownload[];
  highlights: string[];
  recommended?: boolean;
  /**
   * 常用权重：数字越小越靠前；不写则交给 A-Z 自动排序。
   * 排序模型是「常用(rank) > 自动(英文优先，再按拼音)」，见 src/lib/sort.ts。
   */
  rank?: number;
  /**
   * 反馈区形态：不写 = 评论 + 表情都开。
   * 可写 both / comments-only / reactions-only / none（列表见 src/data/feedback.ts）。
   */
  feedback?: FeedbackMode;
}

export interface NavItem {
  name: string;
  desc?: string;
  url: string;
  logo?: string;
  mark?: Mark;
  /** 卡片角标，来自 nav-tags.ts 的字典（已解析成 label + tone） */
  tags?: import('./tags').Tag[];
  /** 所属子类 id，对应 NavCategory.subs 里的某一项；筛选行按它切分 */
  sub?: string;
}

export interface NavCategory {
  id: string;
  title: string;
  subtitle?: string;
  /** 子标签：分类内部再分一层（如邮件 → 常用邮箱 / 域名邮箱 / 自建邮局…） */
  subs?: Array<{ id: string; label: string }>;
  items: NavItem[];
}

export interface ChangelogEntry {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  items?: string[];
  tags?: string[];
}





