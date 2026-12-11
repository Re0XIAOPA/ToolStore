import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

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
 * 新增文章只要往 src/content/docs 丢一个 .md，列表页和详情页自动出现。
 */
const docs = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/docs',
    // 归档文章放在 ./docs/_archive/ 下，URL 仍然是 /docs/<文件名>，旧链接不会断
    generateId: ({ entry }) => entry.replace(/^_archive\//, '').replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** 最后修订日期，页面上会显示 */
    updated: z
      .union([z.string(), z.date()])
      .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10))),
    /** 分组：机场 / 工具 / AI */
    group: z.string().default('机场'),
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
  }),
});

export const collections = { legal, docs };
