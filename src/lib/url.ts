/** 拼接部署基础路径，兼容 GitHub Pages 子目录部署 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL;
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return `${prefix}${path}`;
}

/** 判断当前页面是否属于某个栏目 */
export function isActivePath(current: string, href: string): boolean {
  if (href === '/') return current === '/';
  return current === href || current.startsWith(`${href}/`);
}

/**
 * 扁平构建（FLAT_URLS=1）会把页面输出成 xxx.html，但对外地址不带后缀；
 * canonical、og:url、结构化数据都要用清洗过的路径，否则会指向 /tools/x.html。
 */
export function cleanPath(pathname: string): string {
  return pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
}
