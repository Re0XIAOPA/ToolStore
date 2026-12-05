// 一次性补丁脚本：页脚友链 + Bettbox + 更新日志（用完删除）
import fs from 'node:fs';

const log = [];
function edit(file, fn) {
  const before = fs.readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) { log.push(`SKIP ${file}`); return; }
  fs.writeFileSync(file, after);
  log.push(`OK   ${file}`);
}
function must(hay, needle, label) {
  if (!hay.includes(needle)) throw new Error(`anchor missing: ${label}`);
}

// 1) 页脚资源：友链 · 挂梯子
edit('src/components/SiteFooter.astro', (s) => {
  if (s.includes('guatizi.com')) return s;
  const a = `        <li>
          <a href="https://t.me/ToolStore" target="_blank" rel="noopener noreferrer">友链 · AutoScrapeFreeNodes「免费节点」</a>
        </li>`;
  must(s, a, 'footer t.me link');
  const li = `        <li>
          <a href="https://guatizi.com" target="_blank" rel="noopener noreferrer">友链 · 挂梯子</a>
        </li>`;
  return s.replace(a, a + '\n' + li);
});

// 2) tools.ts：新增 Bettbox
edit('src/data/tools.ts', (s) => {
  if (s.includes("slug: 'bettbox'")) return s;
  const tail = '  ])\n);';
  must(s, tail, 'tools tail');
  return s.replace(tail, `  {
    slug: 'bettbox',
    name: 'Bettbox',
    tagline: 'Mihomo 内核的多平台网络工具箱',
    description:
      '基于 Mihomo 内核的多平台客户端，名字取自 Better Network Toolbox。权限引导、TUN 与托管分流都做成了开箱即用，桌面端原生支持 ARM64，移动端做了低功耗适配；内置网络与 DNS 分流调试工具、首页小组件和可视化参数调节。代码开源、无广告、不收集数据，Windows 版带 OV 代码签名。',
    logo: '/images/tools/Bettbox.png',
    mark: { text: 'BB', from: '#2b3a55', to: '#6c8ebf' },
    repo: 'https://github.com/appshubcc/Bettbox',
    license: 'open',
    status: 'active',
    version: '{version}',
    highlights: ['Mihomo 内核，开箱即用', 'Windows / macOS / Linux / Android 全平台', '内置 DNS 调试与分流工具', '开源无广告，不收集数据'],
    downloads: [
      {
        platform: 'Windows',
        format: 'EXE',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'macOS',
        format: 'DMG',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Linux',
        format: 'DEB',
        file: '{file}',
        url: '{url}',
      },
      {
        platform: 'Android',
        format: 'APK',
        file: '{file}',
        url: '{url}',
      },
    ],
  },
` + tail);
});

// 3) changelog
edit('src/data/changelog.ts', (s) => {
  if (s.includes('新增代理工具 Bettbox')) return s;
  must(s, 'export const changelog: ChangelogEntry[] = [\n', 'changelog head');
  return s.replace('export const changelog: ChangelogEntry[] = [\n', 'export const changelog: ChangelogEntry[] = [\n' + `  {
    date: '2026-12-05',
    title: '新增代理工具 Bettbox，页脚加友链挂梯子',
    tags: ['工具', '站点'],
    items: [
      '代理工具新增 Bettbox（Mihomo 内核，Better Network Toolbox），覆盖 Windows、macOS、Linux、Android 四个平台，版本与安装包由 Releases 自动同步。',
      '页脚「资源」新增友链：挂梯子（guatizi.com）。',
      '补上 Bettbox 官方图标（512px PNG），mark 色块保留作兜底。',
    ],
  },
`);
});

console.log(log.join('\n'));
