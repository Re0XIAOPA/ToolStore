/**
 * 人工投放内容集中在这里；替换 / 暂停一条推广时，不需要改页面结构。
 * 有图就用图：bannerImage 用于整行横条位（首页、导航页），cardImage 用于目录首位的卡片位。
 * 图片放 public/images/ads/ 下，路径写 /images/ads/xxx.jpg；留空则自动回退到文字版。
 */
export const yhlxjSponsor = {
  name: '银河录像局',
  tagline: '新用户专享推广优惠',
  description: '用推广优惠码 XIAOPA 享 95 折。仅限新注册且未下过单的用户使用。',
  code: 'XIAOPA',
  href: 'https://yhlxj.com/C21Ca',
  discount: '95 折',
  /** 横条位（约 8:1）：首页首屏下、导航页列表上方 */
  bannerImage: '/images/ads/yhlxj-banner.jpg',
  /** 目录首位卡片位（约 1.2:1）：机场列表、工具列表 */
  cardImage: '/images/ads/yhlxj-card.jpg',
  qrImage: '',
} as const;