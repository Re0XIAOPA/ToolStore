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

export const collections = { legal, docs };
