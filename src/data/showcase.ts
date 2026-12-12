/**
 * 站内人工维护的推广展示内容。加一条 = 往 showcases 里再塞一个对象，页面不用动。
 * 图放 public/images/showcase/ 下，路径写 /images/showcase/xxx.jpg，建议出 2304×288（8:1，2 倍屏）。
 */

export interface ShowcaseItem {
  /** 横幅图，8:1 出图最贴位；比例不一致会被 cover 裁切 */
  image: string;
  /**
   * 移动端专用素材（建议 4:5 竖版或 3:1），≤640px 时代替 image。
   * 不给也能用：手机上就把横图整宽显示，只缩放不裁切 —— 8:1 的图在 390px 宽屏幕上只有 41px 高，
   * 字会小到看不清，所以有条件时最好补一张移动端图。
   */
  mobileImage?: string;
  /** 点击落地页，带上推广参数 */
  href: string;
  /** 读屏用的一句话，也当图片加载失败的说明 */
  alt: string;
}

/**
 * 横幅位：首页、网址导航、机场推荐、代理工具共用这一份。
 * 数组里有几条就轮播几条 —— 7 秒一换、悬停暂停、右下短条可直接跳；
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
    image: '/images/showcase/yhlxj-strip.jpg',
    href: 'https://yhlxj.com/C21Ca',
    alt: '银河录像局 · 流媒体与 AI 工具一站式订阅，新人优惠码 XIAOPA 立享 95 折',
  },
  {
    image: '/images/showcase/apexkey-strip.jpg',
    href: 'https://apexkey.top/register?ref=9R68HUQS',
    alt: 'Apex Network · 美日韩港新英六国直连，Nano 套餐低至 ¥6/年起，AI 家宽专线 ¥30/月',
  },
];