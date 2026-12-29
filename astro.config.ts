import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点部署在根域名时无需额外配置；若部署到 GitHub Pages 子路径，
// 在构建时设置 BASE_PATH=/ToolStore 即可。
//
// URL 形式：
// - 默认（本地 / GitHub Pages 镜像）：build.format = 'directory'，页面是 xxx/index.html，
//   URL 天然带尾斜杠（/airports/）。
// - 设置 FLAT_URLS=1（Cloudflare Pages 正式站用）：build.format = 'file'，
//   页面输出 xxx.html，URL 不带尾斜杠（/airports）。
//   扁平构建后请跑一次 `node scripts/gen-redirects.mjs` 生成 dist/_redirects，
//   把旧地址 /xxx/ 301 到 /xxx，避免已收录链接 404。
const flatUrls = process.env.FLAT_URLS === '1';
const base = process.env.BASE_PATH ?? '/';

// 站点根地址：sitemap 与 canonical 都从这里拼。
// 主站固定 toolstd.cn；GitHub Pages 项目页镜像构建时必须换成 pages 域名，
// 否则会拼出 https://toolstd.cn/ToolStore/xxx 这种主站上并不存在的地址。
const site =
  process.env.SITE_URL ?? (base === '/' ? 'https://toolstd.cn' : 'https://re0xiaopa.github.io');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: flatUrls ? 'never' : 'ignore',
  build: {
    format: flatUrls ? 'file' : 'directory',
    // 全站样式内联进 HTML：一次请求就能拿到首屏样式，
    // 代价是每页多几 KB，但省掉一个阻塞渲染的 CSS 请求。
    inlineStylesheets: 'always',
  },
  integrations: [
    /**
     * 构建时扫 dist 生成 sitemap-index.xml + sitemap-0.xml：
     * 新增页面不用手动登记，robots.txt 只指向索引文件。
     */
    sitemap({
      // 404 页与本地验收用的 mock 数据不进 sitemap
      filter: (page) => !/\/(404|mock-stats)/.test(page),
      // 按层级给权重：首屏 1.0，栏目首页 0.8，详情页 0.6，法务与归档 0.3
      serialize: (item) => {
        const path = new URL(item.url).pathname.replace(/\/$/, '');
        const depth = path.split('/').filter(Boolean).length;
        const priority =
          path === '' ? 1 : /\/(legal|archive)(\/|$)/.test(path) ? 0.3 : depth === 1 ? 0.8 : 0.6;
        return { ...item, priority };
      },
    }),
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
});
