/**
 * 导航卡片的角标（tag）字典。
 *
 * 维护方式：新增一个角标只改这里一行，条目里写 id 即可，例如 tags: ['free']。
 * - id：数据里写的短标识，一经使用就别改名（改名要同步改条目）
 * - label：卡片上显示的文字
 * - tone：配色，reuse 已有 tone（free / open / zh / warn）；不写则走默认灰
 *
 * 例：
 *   free: { label: '免费', tone: 'free' },
 *   'open-source': { label: '开源', tone: 'open' },
 */
export interface NavTag {
  /** 数据里写的短标识 */
  id: string;
  /** 卡片上显示的文字 */
  label: string;
  /** 配色键，对应 .nav-tag--<tone> */
  tone: string;
}

type TagDef = { label: string; tone?: string };

export const NAV_TAGS: Record<string, TagDef> = {
  free: { label: '免费', tone: 'free' },
  'open-source': { label: '开源', tone: 'open' },
  zh: { label: '中文', tone: 'zh' },
  login: { label: '需注册', tone: 'warn' },
};

/** 把数据里的 id 列表翻成可渲染的角标；未登记的 id 直接显示原文，不至于消失 */
export const resolveTags = (ids?: string[]): NavTag[] =>
  (ids ?? [])
    .filter(Boolean)
    .map((id) => ({
      id,
      label: NAV_TAGS[id]?.label ?? id,
      tone: NAV_TAGS[id]?.tone ?? 'default',
    }));
