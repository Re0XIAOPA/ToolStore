import type { CollectionEntry } from 'astro:content';

export type Announcement = CollectionEntry<'announcements'>;

/**
 * 公告的「今天」：静态站没有服务端，一律按构建那天算。
 * expires 是含当天的字符串比较（YYYY-MM-DD 定长，直接比大小就对）。
 */
export const buildDay = (): string => new Date().toISOString().slice(0, 10);

/** 现行公告：没归档、没到期。到期判断放在这里，别散在各页面里 */
export const isLive = (item: Announcement, today = buildDay()): boolean => {
  if (item.data.archivedAt) return false;
  if (item.data.expires && item.data.expires < today) return false;
  return true;
};

/** 同一天的公告按 updated 再排一次，改过的排前面 */
export const byNewest = (a: Announcement, b: Announcement): number =>
  b.data.date.localeCompare(a.data.date) ||
  (b.data.updated ?? '').localeCompare(a.data.updated ?? '') ||
  a.id.localeCompare(b.id);

/** 现行公告，最新在前 */
export const liveAnnouncements = (list: Announcement[], today = buildDay()): Announcement[] =>
  list.filter((item) => isLive(item, today)).sort(byNewest);

/**
 * 横幅只挂一条：
 *   1. pinned 的优先（置顶的公告更「要紧」）
 *   2. 其余按发布时间倒序，取最新一条
 * 多条同时在线时不要在横幅里堆叠，堆叠会顶掉首屏内容；其余的在 /announcements 里看。
 */
export const bannerAnnouncement = (list: Announcement[], today = buildDay()): Announcement | null => {
  const live = liveAnnouncements(list, today);
  return live.find((item) => item.data.pinned) ?? live[0] ?? null;
};

/** 横幅的「已读」标记：带上 updated，正文一改就重新露出 */
export const dismissKey = (item: Announcement): string =>
  `${item.id}@${item.data.updated ?? item.data.date}`;

/**
 * 归档状态只有一个真相：文件在 _archive/ 且写了 archivedAt。
 * 只满足一半就抛错，避免出现「挪了目录但横幅还在挂」这种半归档。
 */
export const assertArchiveState = (list: Announcement[]): void => {
  const broken = list.filter((item) => {
    const inFolder = Boolean(item.filePath?.replace(/\\/g, '/').includes('/_archive/'));
    return inFolder !== Boolean(item.data.archivedAt);
  });

  if (broken.length > 0) {
    throw new Error(
      `公告归档状态不完整：${broken
        .map(
          (item) =>
            `${item.id}${
              item.filePath?.replace(/\\/g, '/').includes('/_archive/')
                ? '（在 _archive 目录但没写 archivedAt）'
                : '（写了 archivedAt 但不在 _archive 目录）'
            }`,
        )
        .join('；')}`,
    );
  }
};
