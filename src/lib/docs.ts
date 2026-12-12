import type { CollectionEntry } from 'astro:content';
import { DEFAULT_DOC_GROUP, DOC_GROUP_KEYS, docGroupLabel } from '../data/docs-groups';

/**
 * 从文件路径里取组目录名：
 *   src/content/docs/airport/choose-airport.md -> 'airport'
 *   src/content/docs/_archive/airport/x.md     -> 'airport'
 * 文件直接躺在 docs 根目录（没有组文件夹）时返回 undefined。
 */
export const folderGroupKey = (filePath?: string): string | undefined => {
  if (!filePath) return undefined;
  const normalized = filePath.replace(/\\/g, '/');
  const anchor = 'src/content/docs/';
  const at = normalized.indexOf(anchor);
  const tail = at >= 0 ? normalized.slice(at + anchor.length) : normalized;
  const parts = tail.split('/').filter(Boolean);
  if (parts[0] === '_archive') parts.shift();
  // 只剩文件名 = 没放组目录
  if (parts.length < 2) return undefined;
  return DOC_GROUP_KEYS.has(parts[0]) ? parts[0] : undefined;
};

/**
 * 文档最终归属的组名：
 *   1. frontmatter 里写了 group 就用它（优先级最高，可用来临时改组）
 *   2. 否则看文件所在的组文件夹
 *   3. 都没有就落到默认组
 */
export const docGroup = (doc: CollectionEntry<'docs'>): string => {
  const explicit = doc.data.group?.trim();
  if (explicit) return explicit;
  const folder = folderGroupKey(doc.filePath);
  return (folder && docGroupLabel(folder)) || DEFAULT_DOC_GROUP;
};