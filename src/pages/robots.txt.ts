import type { APIRoute } from 'astro';

/**
 * robots.txt 在构建期生成，而不是往 public/ 塞一个静态文件：
 * 主站与 GitHub Pages 镜像的域名、子路径都不同，静态文件只能写死一个地址，
 * 这里直接读 astro.config 里的 site 与 base，两边都能拼对。
 */
export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    '# 404 页与构建产物里的内部目录不需要收录',
    'Disallow: /404',
    'Disallow: /_astro/',
    '',
    `Sitemap: ${origin}${base}/sitemap-index.xml`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
