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
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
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
  }),
});

export const collections = { legal, docs };
