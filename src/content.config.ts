import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { DOC_GROUP_KEYS } from './data/docs-groups';

/**
 * 条款类文档：一个主题一个 Markdown 文件，路由统一在 /legal/<文件名>。
 * 想加新条款（例如「广告与推广说明」），往 src/content/legal 里丢一个 .md 即可，页面自动出现。
 */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** 最后修订日期，页面上会显示 */
    // YAML 会把不带引号的 2026-12-06 解析成 Date，这里统一归一成 YYYY-MM-DD
    updated: z
      .union([z.string(), z.date()])
      .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10))),
    order: z.number().default(99),
  }),
});

/**
 * 文档 / 教程：一个主题一个 Markdown 文件，路由在 /docs/<文件名>。
 * 分组看目录：src/content/docs/<组目录>/<文章>.md，组目录名与中文组名的对应关系在
 * src/data/docs-groups.ts 里配置；frontmatter 里写 group 可以覆盖目录分组。
 */
const docs = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/docs',
    /**
     * 路由只取文件名，组目录和 _archive 都不进 URL：
     *   airport/choose-airport.md -> choose-airport
     *   _archive/airport/x.md     -> x
     */
    generateId: ({ entry }) => {
      const parts = entry.replace(/\.md$/, '').split('/').filter(Boolean);
      if (parts[0] === '_archive') parts.shift();
      if (parts.length > 1 && DOC_GROUP_KEYS.has(parts[0])) parts.shift();
      return parts.join('/');
    },
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** 最后修订日期，页面上会显示 */
    updated: z
      .union([z.string(), z.date()])
      .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10))),
    /**
     * 分组，可不写：默认取文件所在组文件夹（src/data/docs-groups.ts 里的 key）。
     * 写了就以这里为准，用来临时改归属而不用挪文件。
     */
    group: z.string().optional(),
    order: z.number().default(99),
    /** 阅读时长（分钟），手写比算字数更诚实 */
    minutes: z.number().default(5),
    /** 卡片标题右侧的小标签，例如「必读」「新手」「站务」 */
    badge: z.string().optional(),
    /**
     * 归档时间，YYYY-MM-DD：写了就是已归档。
     * 归档文章的 Markdown 要放进 src/content/docs/_archive/，两处必须同时满足，
     * 只写字段不挪目录（或挪了目录不写日期）构建时会报错，避免半归档状态。
     */
    archivedAt: z
      .union([z.string(), z.date()])
      .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10)))
      .optional(),
    /** 归档原因，一句话，例如「内容已并入《怎么挑机场》」 */
    archiveNote: z.string().optional(),
    /**
     * 详情页底部的「上一篇 / 下一篇」开关，默认 true。
     * 少数文章（单篇说明书那种）不需要前后跳，写 false 即可。
     */
    prevNext: z.boolean().default(true),
    /**
     * 反馈区（评论 + 表情）形态，不写 = both（都开）。
     * 可写 both / comments-only / reactions-only / none，也可以写 false 简写成 none。
     * 像《文档更新与维护说明》这种站务说明不需要讨论，写 none 即可。
     */
    feedback: z
      .union([z.boolean(), z.enum(['both', 'comments-only', 'reactions-only', 'none', 'on', 'off'])])
      .optional(),
  }),
});

/**
 * 公告：一个公告一个 Markdown 文件，统一放 src/content/announcements/。
 *
 * 两档，用 level 区分，不靠文件夹：
 *   simple   普通公告 —— 只有正文，横幅上显示一行，列表里是纯文字，没有详情页
 *   advanced 高级公告 —— 必须有 title，有 /announcements/<文件名> 详情页，横幅可点进去
 *
 * 归档同样两处一致：文件挪进 _archive/ 且 frontmatter 写 archivedAt，缺一半构建报错。
 */
const day = z
  .union([z.string(), z.date()])
  .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10)));

const announcements = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/announcements',
    /** 路由只取文件名，_archive 不进 URL：_archive/2026-11-old.md -> 2026-11-old */
    generateId: ({ entry }) => {
      const parts = entry.replace(/\.md$/, '').split('/').filter(Boolean);
      if (parts[0] === '_archive') parts.shift();
      return parts.join('/');
    },
  }),
  schema: z
    .object({
      /** simple = 普通公告，advanced = 高级公告 */
      level: z.enum(['simple', 'advanced']).default('simple'),
      /** 发布日，列表按它倒序 */
      date: day,
      /** 正文改过就更新它：横幅据此重新露出（关闭状态按 id@updated 记） */
      updated: day.optional(),
      /** 高级公告必填；普通公告不写，写了就报错 */
      title: z.string().optional(),
      /** 列表上的一句话摘要，高级公告用；不写就只显示标题 */
      description: z.string().optional(),
      /** 到期日，含当天；过了就不再上横幅、不再算「现行公告」 */
      expires: day.optional(),
      /** 多条同时在线时，置顶的那条优先占横幅 */
      pinned: z.boolean().default(false),
      /** 横幅右侧的站外按钮，例如新域名地址 */
      link: z.string().optional(),
      /**
       * 详情页底部的「上一篇 / 下一篇」，默认 false：
       * 公告是「一条一条的通知」，不是连着读的教程，默认不给前后跳。
       */
      prevNext: z.boolean().default(false),
      /**
       * 反馈区（评论 + 表情）形态，默认 none：
       * 公告底下不挂讨论区，要讨论去文档页或仓库 Issue。
       * 需要时写 both / comments-only / reactions-only。
       */
      feedback: z
        .union([z.boolean(), z.enum(['both', 'comments-only', 'reactions-only', 'none', 'on', 'off'])])
        .optional(),
      /** 归档日：写了就是已归档，文件必须同时在 _archive/ 目录 */
      archivedAt: day.optional(),
      archiveNote: z.string().optional(),
    })
    .superRefine((value, ctx) => {
      if (value.level === 'advanced' && !value.title) {
        ctx.addIssue({ code: 'custom', message: '高级公告必须写 title（横幅和详情页都用它）' });
      }
      if (value.level === 'simple' && value.title) {
        ctx.addIssue({ code: 'custom', message: '普通公告不写 title：横幅只显示正文，写了标题横幅没地方放' });
      }
    }),
});

export const collections = { legal, docs, announcements };
