import { defineConfig } from 'astro/config';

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

export default defineConfig({
  output: 'static',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: flatUrls ? 'never' : 'ignore',
  build: {
    format: flatUrls ? 'file' : 'directory',
    // 全站样式内联进 HTML：一次请求就能拿到首屏样式，
    // 代价是每页多几 KB，但省掉一个阻塞渲染的 CSS 请求。
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
});
