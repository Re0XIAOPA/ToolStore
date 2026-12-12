/**
 * 人工投放内容集中在这里；替换 / 暂停一条推广时，不需要改页面结构。
 * 二维码素材待提供后填入 qrImage（放到 public/images/ads/ 下）。
 */
export const yhlxjSponsor = {
  name: '银河录像局',
  tagline: '新用户专享推广优惠',
  description: '用推广优惠码 XIAOPA 享 95 折。仅限新注册且未下过单的用户使用。',
  code: 'XIAOPA',
  href: 'https://yhlxj.com/C21Ca',
  discount: '95 折',
  qrImage: '',
} as const;
