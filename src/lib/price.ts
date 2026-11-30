import type { Platform, Tool } from '../data/types';

export interface StoreInfo {
  /** 展示用价格：$2.99 / $9.99 / 免费 / 免费 + 内购 */
  price: string;
  /** 商店区域，美区 = '美区' */
  region?: string;
  /** 该价格对应的平台 */
  platform: Platform;
  /** 是否为付费 */
  paid: boolean;
}

/** US$2.99 → $2.99；免费类文案原样保留 */
export function formatPrice(price?: string): string {
  if (!price) return '';
  return price.replace(/^US\$/i, '$');
}

/** 取一个工具的商店标价与地区（目前只来自 App Store / Play Store 条目） */
export function storeInfo(tool: Tool): StoreInfo | undefined {
  const item = tool.downloads.find((download) => download.price);
  if (!item?.price) return undefined;

  const price = formatPrice(item.price);
  return {
    price,
    region: item.store === 'us' ? '美区' : undefined,
    platform: item.platform,
    paid: price.includes('$'),
  };
}
