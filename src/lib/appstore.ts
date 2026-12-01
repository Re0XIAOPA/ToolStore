import storeData from '../data/stores.json';

/** iTunes lookup 返回的一件结果（只留用得到的字段） */
export interface StoreApp {
  id: string;
  /** 商店里的当前版本，如 2.2.93 */
  version: string;
  /** 展示用价格，如 $2.99；免费应用是「免费」 */
  price?: string;
  currency?: string;
  /** 当前版本上架时间，YYYY-MM-DD */
  releasedAt?: string;
  /** 商店页地址 */
  url?: string;
}

export interface StoreCache {
  generatedAt: string | null;
  apps: Record<string, StoreApp>;
}

const cache = storeData as unknown as StoreCache;

/** 从 App Store 链接里抠出数字 id */
export function appStoreId(url: string | undefined): string | undefined {
  if (!url) return undefined;
  const match = url.match(/id(\d{6,})/);
  return match?.[1];
}

/** 查某个商店地址对应的快照（没有就返回 undefined） */
export function storeApp(url: string | undefined): StoreApp | undefined {
  const id = appStoreId(url);
  return id ? cache.apps[id] : undefined;
}
