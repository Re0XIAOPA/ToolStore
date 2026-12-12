/**
 * 人工投放内容集中在这里；替换 / 暂停一条推广时，不需要改页面结构。
 * 图片放 public/images/ads/ 下，路径写 /images/ads/xxx.jpg。
 */

/** 横幅位的一条素材 */
export interface AdBanner {
  /** 图放 public/images/ads/ 下，写 /images/ads/xxx.jpg。建议出 2304×288（8:1，2 倍屏） */
  image: string;
  /** 点击后的落地页，记得带上推广参数 */
  href: string;
  /** 读屏用的一行话；图片挂了时也显示这句 */
  alt: string;
}

/**
 * 横幅轮播：数组里有几条就轮播几条，6 秒一换，鼠标悬停暂停，底部小圆点可直接跳。
 * 只放一条时就是一张静态图，不轮播。
 *
 * 加第二条照这个写：
 *   {
 *     image: '/images/ads/example-banner.jpg',
 *     href: 'https://example.com/?code=XXX',
 *     alt: '示例平台 · 新用户立减 20',
 *   },
 */
export const adBanners: AdBanner[] = [
  {
    image: '/images/ads/yhlxj-banner.jpg',
    href: 'https://yhlxj.com/C21Ca',
    alt: '银河录像局 · 流媒体与 AI 工具一站式订阅，新人优惠码 XIAOPA 立享 95 折',
  },
];

/** 文字版兜底 + 目录卡片位用 */
export const yhlxjSponsor = {
  name: '银河录像局',
  tagline: '新用户专享推广优惠',
  description: '用推广优惠码 XIAOPA 享 95 折。仅限新注册且未下过单的用户使用。',
  code: 'XIAOPA',
  href: 'https://yhlxj.com/C21Ca',
  discount: '95 折',
  /** 卡片位（约 1.2:1）：目录首位。留空则回退文字卡 */
  cardImage: '/images/ads/yhlxj-card.jpg',
  qrImage: '',
} as const;