/**
 * 站内人工维护的推广展示内容。加一条 = 往 showcases 里再塞一个对象，页面不用动。
 * 图放 public/images/showcase/ 下，路径写 /images/showcase/xxx.jpg。
 *
 * 三档素材（都按 2 倍屏出，浏览器自己按断点挑，缺哪档就退回上一档）：
 *   桌面 >1024px  → image       2304×288  8:1   版心约 1152px 宽，实际显示 144px 高
 *   iPad 641–1024 → tabletImage 1440×360  4:1   实际显示约 176px 高
 *   手机 ≤640px   → mobileImage  750×250  3:1   实际显示约 108px 高
 * 完整规格（元素预算、安全边、换图流程）见 public/images/showcase/README.md，
 * 出图前先照那张表来，别到上线才发现手机上的字糊。
 */

export interface ShowcaseItem {
  /** 桌面横幅图，8:1 出图最贴位（2304×288）；比例不一致会被 cover 裁切 */
  image: string;
  /** iPad 用图，4:1（1440×360）；不填就沿用 image */
  tabletImage?: string;
  /** 手机用图，3:1（750×250）；不填就沿用 image */
  mobileImage?: string;
  /** 点击落地页，带上推广参数 */
  href: string;
  /** 读屏用的一句话，也当图片加载失败的说明 */
  alt: string;
  /**
   * 可选的到期时间，包期合作收尾用。格式 `2027-01-31`（按 UTC+8 当天 23:59:59 到期）或完整 ISO。
   * 到期后构建时会把它滤掉；构建之后才到期的，前端脚本也会摘掉这一帧。
   * 不填 = 长期有效（返佣类合作一般不填）。
   * 到期只下线推广位，机场的收录、详情页和排序都不受影响。
   */
  expiresAt?: string;
}

/**
 * 横幅位：首页、网址导航、机场推荐、代理工具共用这一份。
 * 数组里有几条就轮播几条 —— 5 秒一换、悬停暂停、右下短条可直接跳；
 * 只留一条就是静态图（不出圆点），清空则整块推广位不渲染。
 *
 * 再加一条，照抄这段改三个字段：
 * {
 *   image: '/images/showcase/example-strip.jpg',
 *   href: 'https://example.com/?code=XXX',
 *   alt: '平台名 · 一句话说明优惠',
 * },
 */
export const showcases: ShowcaseItem[] = [
  {
    image: '/images/showcase/luwu-strip.jpg',
    tabletImage: '/images/showcase/luwu-tablet.jpg',
    mobileImage: '/images/showcase/luwu-mobile.jpg',
    href: 'https://luwu.fyi/console/register?aff=XNT7DT',
    alt: 'Luwu Network 鹿雾 · 七国直连与中转，月付 ¥9.9 起，限时 5 折',
  },
  {
    image: '/images/showcase/yhlxj-strip.jpg',
    tabletImage: '/images/showcase/yhlxj-tablet.jpg',
    mobileImage: '/images/showcase/yhlxj-mobile.jpg',
    href: 'https://yhlxj.com/C21Ca',
    alt: '银河录像局 · 流媒体与 AI 工具一站式订阅，新人优惠码 XIAOPA 立享 95 折',
  },
  {
    image: '/images/showcase/apexkey-strip.jpg',
    tabletImage: '/images/showcase/apexkey-tablet.jpg',
    mobileImage: '/images/showcase/apexkey-mobile.jpg',
    href: 'https://apexkey.top/register?ref=9R68HUQS',
    alt: 'Apex Network · 美日韩港新英六国直连，Nano 套餐低至 ¥6/年起，AI 家宽专线 ¥30/月',
  },
  {
    image: '/images/showcase/kitty-strip.jpg',
    tabletImage: '/images/showcase/kitty-table.jpg',
    mobileImage: '/images/showcase/kitty-mobile.jpg',
    href: 'https://kitty.fo/register?invite=QY876M9I',
    alt: 'Kitty Network · 万顷波中得自由，高速 IPLC/BGP 专线，全平台解锁流媒体与 AI',
  },
];