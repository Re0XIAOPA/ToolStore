import shotsData from '../data/appshots.json';
import type { Gallery, GalleryShot } from '../data/types';

/** 一个 App 的商店截图：按设备分组，值为本地 webp 路径 */
interface ShotRecord {
  slug: string;
  name: string;
  iphone?: string[];
  ipad?: string[];
  tv?: string[];
}

const shots = shotsData as unknown as Record<string, ShotRecord>;

const DEVICES = [
  ['iphone', 'iPhone'],
  ['ipad', 'iPad'],
  ['tv', 'Apple TV'],
] as const;

/**
 * 用 App Store 截图拼出详情页的截图画廊。
 * 数据在 src/data/appshots.json，图片存在 public/images/shots/<slug>/，
 * 由 scripts/fetch-app-shots.mjs 拉取，不需要构建时联网。
 */
export function storeGallery(appId: string | undefined): Gallery | undefined {
  if (!appId) return undefined;
  const record = shots[appId];
  if (!record) return undefined;

  const list: GalleryShot[] = [];
  for (const [device, label] of DEVICES) {
    const files = record[device] ?? [];
    files.forEach((src, index) => {
      list.push({
        src,
        platform: device,
        alt: `${record.name} ${label} 截图 ${index + 1}`,
      });
    });
  }

  if (!list.length) return undefined;
  // autoPlatform：手机 / 平板 / 电视只显示自己那组，桌面显示全部
  return { layout: 'platform', autoPlatform: true, shots: list };
}
