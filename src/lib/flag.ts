import { FLAG_CODES } from '../data/flags';

/** 不支持国旗的代码以外的特殊值，如 "global" / "xx" 也当作无国旗处理 */
const ALL = new Set(FLAG_CODES.map((c) => c.toLowerCase()));

/**
 * 把节点上的地区代码规范化为国旗资源路径。
 * 支持大小写混写（cn / CN / Cn 都认），也接受 "global"、"100+" 这类占位值——
 * 不存在的代码一律返回 undefined，页面就不会画出破图。
 */
export function flagSrc(code?: string): string | undefined {
  if (!code) return undefined;
  const key = code.trim().toLowerCase();
  if (!ALL.has(key)) return undefined;
  return `/images/flags/${key}.svg`;
}

/** 只有确实有国旗资源时才认这个代码，供数据校验/调试用 */
export function normalizeCode(code?: string): string | undefined {
  if (!code) return undefined;
  const key = code.trim().toLowerCase();
  return ALL.has(key) ? key : undefined;
}
