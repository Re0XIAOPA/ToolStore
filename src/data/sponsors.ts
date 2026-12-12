/**
 * 人工投放内容集中在这里。加一条广告 = 往 adBanners 里再塞一个对象，页面不用动。
 * 图放 public/images/ads/ 下，路径写 /images/ads/xxx.jpg，建议出 2304×288（8:1，2 倍屏）。
 */

export interface AdBanner {
  /** 横幅图，8:1 出图最贴位；比例不一致会被 cover 裁切 */
  image: string;
  /** 点击落地页，带上推广参数 */
  href: string;
  /** 读屏用的一句话，也当图片加载失败的说明 */
  alt: string;
}

/**
 * 横幅位：首页、网址导航、机场推荐、代理工具共用这一份。
 * 数组里有几条就轮播几条 —— 6 秒一换、悬停暂停、右下短条可直接跳；
 * 只留一条就是静态图（不出圆点），清空则整块广告位不渲染。
 *
 * 再加一条，照抄这段改三个字段：
 * {
 *   image: '/images/ads/example-banner.jpg',
 *   href: 'https://example.com/?code=XXX',
 *   alt: '平台名 · 一句话说明优惠',
 * },
 */
export const adBanners: AdBanner[] = [
  {
    image: '/images/ads/yhlxj-banner.jpg',
    href: 'https://yhlxj.com/C21Ca',
    alt: '银河录像局 · 流媒体与 AI 工具一站式订阅，新人优惠码 XIAOPA 立享 95 折',
  },
  {
    image: '/images/ads/apexkey-banner.jpg',
    href: 'https://apexkey.top/register?ref=9R68HUQS',
    alt: 'Apex Network · 美日韩港新英六国直连，Nano 套餐低至 ¥6/年起，AI 家宽专线 ¥30/月',
  },
];