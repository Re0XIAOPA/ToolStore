/**
 * 全站标签（角标）字典：导航卡片与文档卡片共用一套。
 *
 * 维护方式：新增标签只在下面加一行，条目里引用 id 即可。
 * - id：数据里写的短标识（文档 frontmatter 的 badge 可以直接写中文，会按 label 反查）
 * - label：界面上显示的文字
 * - tone：配色键，对应 CSS 里的 .tag--<tone>；同一套 tone 全站通用
 *
 * 设计约束：所有标签尺寸、圆角、字重完全一致，只有「浅底 + 同色文字」的色相不同，
 * 不出现黑底实心这类破坏一致性的强调样式。
 */
export type TagTone = 'green' | 'violet' | 'pink' | 'red' | 'blue' | 'amber' | 'neutral';

export interface Tag {
  id: string;
  label: string;
  tone: TagTone;
}

type TagDef = { label: string; tone: TagTone };

export const TAGS: Record<string, TagDef> = {
  // 站点属性类
  free: { label: '免费', tone: 'green' },
  'open-source': { label: '开源', tone: 'violet' },
  zh: { label: '中文', tone: 'pink' },
  login: { label: '需注册', tone: 'neutral' },
  // 文档类（frontmatter 里 badge 写中文也能对上）
  must: { label: '必读', tone: 'red' },
  fresh: { label: '新手', tone: 'blue' },
  notice: { label: '公告', tone: 'amber' },
};

const BY_LABEL = new Map(
  Object.entries(TAGS).map(([id, def]) => [def.label, { id, label: def.label, tone: def.tone }]),
);

/** 用 id 取标签；没登记的原样显示，不至于整块消失 */
export const tagById = (id: string): Tag => {
  const def = TAGS[id];
  return { id, label: def?.label ?? id, tone: def?.tone ?? 'neutral' };
};

/** 用中文名反查标签（文档 frontmatter 的 badge 就是这种情况） */
export const tagByLabel = (label: string): Tag => {
  const hit = BY_LABEL.get(label);
  return hit ? { ...hit } : tagById(label);
};

export const resolveTags = (ids?: string[]): Tag[] => (ids ?? []).filter(Boolean).map(tagById);
