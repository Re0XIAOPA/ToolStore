/**
 * GitHub 下载加速镜像（前缀式代理）：把原始 GitHub 链接原样拼在 prefix 后面即可。
 * 例：https://ghfast.top/https://github.com/owner/repo/releases/download/v1/a.zip
 *
 * 名单只收录公开发布、长期可用的前缀代理；排序即默认推荐顺序（靠前的更稳）。
 * 新增/下架直接改这里，前端菜单与下载链接会自动跟着变。
 */
export interface GithubMirror {
  /** 显示名 */
  name: string;
  /** 前缀，末尾必须带 / */
  prefix: string;
  /** 一句备注，展示在菜单里 */
  note?: string;
}

export const githubMirrors: GithubMirror[] = [
  { name: 'gh-proxy', prefix: 'https://gh-proxy.com/', note: 'Anycast CDN · 实测最快，大文件也稳' },
  { name: 'github.xxlab', prefix: 'https://github.xxlab.tech/', note: '阿里云 CDN · 国内节点' },
  { name: 'ghproxy.monkeyray', prefix: 'https://ghproxy.monkeyray.net/', note: 'Cloudflare CDN' },
  { name: 'gh.sixyin', prefix: 'https://gh.sixyin.com/', note: 'Cloudflare CDN' },
  { name: 'ghfast', prefix: 'https://ghfast.top/', note: 'Cloudflare CDN · 部分地区 TLS 握手失败' },
  { name: 'ghproxy.net', prefix: 'https://ghproxy.net/', note: '法国节点 · 大文件偏慢' },
];

/** 拼接镜像地址；只对 github.com 链接生效，其余原样返回 */
export function mirrorUrl(prefix: string, url: string): string {
  if (!/^https:\/\/github\.com\//i.test(url)) return url;
  return `${prefix}${url}`;
}

/** 是否为可用镜像加速的 GitHub 下载链接 */
export function canMirror(url?: string): boolean {
  return Boolean(url && /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases\/download\//i.test(url));
}
