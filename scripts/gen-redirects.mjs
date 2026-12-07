/**
 * 扁平 URL 构建（FLAT_URLS=1）后生成 dist/_redirects。
 *
 * 扁平构建把 /airports 输出成 airports.html，旧的目录式地址 /airports/ 会 404；
 * 这里给每个页面加一条 301，把带尾斜杠的旧地址永久跳到不带斜杠的新地址，
 * 保住已经被搜索引擎收录的链接。仅 Cloudflare Pages 会读取这个文件。
 */
import { readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const base = (process.env.BASE_PATH ?? '/').replace(/\/+$/, '');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const pages = (await walk(dist)).filter((file) => {
  const rel = relative(dist, file).split(sep).join('/');
  // index.html 是站点根和 404，不需要重定向
  return rel !== 'index.html' && rel !== '404.html';
});

// 已下线或合并的旧教程，跳到内容最接近的新教程
const LEGACY = [
  ['/docs/client-guide', '/docs/clash-verge'],
  ['/docs/import-subscription', '/docs/clash-verge'],
  ['/docs/protocol-basics', '/docs/clash-verge'],
  ['/docs/ai-tools-install', '/docs/chatgpt-codex'],
  ['/docs/speed-test', '/docs/choose-airport'],
];

const rules = pages.map((file) => {
  const rel = relative(dist, file).split(sep).join('/').replace(/\.html$/, '');
  const from = `${base}/${rel}/`;
  const to = `${base}/${rel}`;
  return `${from} ${to} 301`;
});

const header = [
  '# 由 scripts/gen-redirects.mjs 生成，请勿手改',
  '# 旧目录式地址（带尾斜杠）-> 扁平地址（不带斜杠）',
  '',
].join('\n');

const legacyRules = LEGACY.map(([from, to]) => `${base}${from} ${base}${to} 301`);

await writeFile(
  join(dist, '_redirects'),
  header + rules.join('\n') + '\n' + '# 旧教程 -> 对应新教程\n' + legacyRules.join('\n') + '\n',
  'utf8',
);
console.log(`_redirects 已生成：${rules.length} 条扁平跳转 + ${legacyRules.length} 条旧教程跳转`);
