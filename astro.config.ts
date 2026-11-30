import { defineConfig } from 'astro/config';

// 站点部署在根域名时无需额外配置；若部署到 GitHub Pages 子路径，
// 在构建时设置 BASE_PATH=/ToolStore 即可。
export default defineConfig({
  output: 'static',
  base: process.env.BASE_PATH ?? '/',
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
});
