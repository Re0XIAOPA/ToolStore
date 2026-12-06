import { pinyin } from 'pinyin-pro';

/**
 * 列表排序：常用（手写权重）优先，其次 A-Z 自动排序。
 *
 * 1. `rank` 数字越小越靠前；不写 rank 的条目一律排在写了的后面（视为 Infinity）。
 * 2. rank 相同或都没写时按名称自动排序（A-Z）：
 *    - 先按「字符种类」分桶：英文/数字（0）整体排在中文（1）前面；
 *    - 同一桶内：英文按小写字符串比较（数字自然排在字母前），中文按不带声调的全拼比较；
 *    - 全拼相同再退回原字符比较，保证顺序稳定可复现。
 *
 * 不依赖 `localeCompare('zh-CN')`：中英文混排时它的汉字/拉丁相对位置在
 * Node 与各浏览器间并不一致，分桶 + 显式拼音键才能保证构建产物和预期一致。
 */
export interface Ranked {
  name: string;
  /** 常用权重：数字越小越靠前；不写表示交给自动排序 */
  rank?: number;
}

/** 去掉开头的符号/emoji，避免 `「XX」`、`🔥XX` 影响分桶 */
function cleanName(name: string): string {
  return name.replace(/^[\s\-_·•~!@#$%^&*()+=|\\/<>"'`[\]{}:;,.?]+/u, '').trim();
}

/** 0 = 英文/数字，1 = 中文及其他 */
function bucketOf(name: string): number {
  const first = [...cleanName(name)][0] ?? '';
  return /[0-9A-Za-z]/.test(first) ? 0 : 1;
}

/** 自动排序键：英文取小写原文，中文取无声调全拼 */
export function nameKey(name: string): string {
  const cleaned = cleanName(name);
  if (bucketOf(cleaned) === 0) return cleaned.toLowerCase();
  return pinyin(cleaned, { toneType: 'none', type: 'array' })
    .join('')
    .toLowerCase();
}

/** A-Z 比较：先英文后中文，桶内按名字/拼音 */
export function compareName(a: string, b: string): number {
  const bucketA = bucketOf(a);
  const bucketB = bucketOf(b);
  if (bucketA !== bucketB) return bucketA - bucketB;

  const keyA = nameKey(a);
  const keyB = nameKey(b);
  if (keyA !== keyB) return keyA < keyB ? -1 : 1;

  const cleanA = cleanName(a);
  const cleanB = cleanName(b);
  if (cleanA !== cleanB) return cleanA < cleanB ? -1 : 1;
  return 0;
}

function rankOf(item: Ranked): number {
  return Number.isFinite(item.rank) ? Number(item.rank) : Number.POSITIVE_INFINITY;
}

/** 常用权重 > 自动 A-Z；不改动传入数组 */
export function sortByRankThenName<T extends Ranked>(list: readonly T[]): T[] {
  return [...list].sort((a, b) => rankOf(a) - rankOf(b) || compareName(a.name, b.name));
}

/** 徽章权重：常规（常驻）0 > 热门（站长推荐）1 > 普通 2 */
export function badgeWeight(item: { regular?: boolean; featured?: boolean }): number {
  if (item.regular) return 0;
  if (item.featured) return 1;
  return 2;
}

/**
 * 列表排序：常规 > 热门 > 普通；组内先看 showcase（本期精选），再看 rank，最后按名字。
 * 组内不写 rank/showcase 的照旧走 A-Z。
 */
export function sortByBadgeThenRank<
  T extends Ranked & { regular?: boolean; featured?: boolean; showcase?: number },
>(list: readonly T[]): T[] {
  return [...list].sort(
    (a, b) =>
      badgeWeight(a) - badgeWeight(b) ||
      (a.showcase ?? 99) - (b.showcase ?? 99) ||
      rankOf(a) - rankOf(b) ||
      compareName(a.name, b.name)
  );
}
