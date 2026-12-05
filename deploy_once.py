"""一次性补丁：机场索引/类型/工具内核/卡片/详情页/样式/更新日志（用完即删）"""
import re


def patch(path, pairs):
    with open(path, encoding='utf-8') as fh:
        s = fh.read()
    for old, new in pairs:
        if old not in s:
            raise SystemExit(f'anchor missing in {path}: {old[:50]!r}')
        s = s.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(s)


# 1) 机场索引注册
patch('src/data/airports/index.ts', [
    ("import apex from './apex';", "import apex from './apex';\nimport bbxy from './bbxy';\nimport yifen from './yifen';"),
    ("  apex,\n];", "  apex,\n  bbxy,\n  yifen,\n];"),
])

# 2) Tool 类型加 core
patch('src/data/types.ts', [
    ("""  tagline?: string;
  description?: string;
  logo?: string;""",
     """  tagline?: string;
  /** 代理内核，如 Mihomo / sing-box / Xray；闭源自研的写「自有内核」；不写则不显示 */
  core?: string;
  description?: string;
  logo?: string;"""),
])

# 3) 每个工具写入 core
CORES = {
    'clash-verge': 'Mihomo', 'clash-nyanpasu': 'Mihomo', 'mihomo-party': 'Mihomo',
    'clash-meta': 'Mihomo', 'flclash': 'Mihomo', 'hiddify': 'sing-box',
    'karing': 'sing-box', 'clashmi': 'Mihomo', 'v2rayn': 'Xray', 'v2rayng': 'Xray',
    'sing-box': 'sing-box', 'gui-for-singbox': 'sing-box', 'gui-for-clash': 'Mihomo',
    'nekobox': 'sing-box', 'surfboard': '自有内核', 'v2rayu': 'Xray',
    'shadowrocket': '自有内核', 'quantumult-x': '自有内核', 'surge': '自有内核',
    'stash': '自有内核', 'streisand': '多内核', 'v2box': 'Xray',
    'oneclick': '自有内核', 'npv-tunnel': '自有内核', 'bettbox': 'Mihomo',
}

with open('src/data/tools.ts', encoding='utf-8') as fh:
    tools_src = fh.read()

for slug, core in CORES.items():
    pattern = re.compile(r"(    slug: '%s',\n(?:    [^\n]*\n)*?)(  \},)" % re.escape(slug))
    match = pattern.search(tools_src)
    if not match:
        raise SystemExit(f'slug block missing: {slug}')
    lines = match.group(1).split('\n')
    idx = None
    for i, line in enumerate(lines):
        if line.strip().startswith('tagline:'):
            idx = i
            break
    if idx is None:
        for i, line in enumerate(lines):
            if line.strip().startswith('name:'):
                idx = i
                break
    if idx is None:
        raise SystemExit(f'no anchor line in {slug}')
    lines.insert(idx + 1, f"    core: '{core}',")
    tools_src = tools_src[:match.start(1)] + '\n'.join(lines) + tools_src[match.end(1):]

with open('src/data/tools.ts', 'w', encoding='utf-8') as fh:
    fh.write(tools_src)

# 4) defineTool 透传 core
patch('src/lib/auto.ts', [
    ("""    name: spec.name,
    tagline: spec.tagline,""",
     """    name: spec.name,
    tagline: spec.tagline,
    core: spec.core,"""),
])

# 5) 卡片显示内核
patch('src/components/ToolCard.astro', [
    ('      {tool.version && <span class="tool-card__version">{tool.version}</span>}',
     '      {tool.core && <span class="tool-card__core">{tool.core}</span>}\n      {tool.version && <span class="tool-card__version">{tool.version}</span>}'),
])

# 6) AppIcon：webp 也走小图
patch('src/components/AppIcon.astro', [
    ("const smallLogo = logo && /\\.(png|jpe?g)$/i.test(logo) ? logo.replace(/\\.(png|jpe?g)$/i, '-sm.webp') : logo;",
     "const smallLogo = logo && /\\.(png|jpe?g|webp)$/i.test(logo) ? logo.replace(/\\.(png|jpe?g|webp)$/i, '-sm.webp') : logo;"),
])

# 7) 详情页：hero chip + 项目信息行
patch('src/pages/tools/[slug].astro', [
    ('          <span class="chip">{licenseText}</span>',
     '          {tool.core && <span class="chip">内核 · {tool.core}</span>}\n          <span class="chip">{licenseText}</span>'),
    ("""            <div class="row">
              <dt>授权</dt>""",
     """            {tool.core && (
              <div class="row">
                <dt>内核</dt>
                <dd>{tool.core}</dd>
              </div>
            )}
            <div class="row">
              <dt>授权</dt>"""),
])

# 8) 卡片内核样式
patch('src/styles/global.css', [
    (""".tool-card__version {
  flex: none;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
}""",
     """.tool-card__version {
  flex: none;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
}

/* 卡片上标内核（Mihomo / sing-box / Xray …），和版本号同排 */
.tool-card__core {
  flex: none;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.08);
  color: #2563eb;
  font-size: 11.5px;
  line-height: 1.5;
}"""),
])

# 9) 更新日志
with open('src/data/changelog.ts', encoding='utf-8') as fh:
    log_src = fh.read()
entry = """export const changelog: ChangelogEntry[] = [
  {
    date: '2026-12-05',
    title: '新增百变小樱、一分机场；代理工具补内核标注',
    tags: ['机场', '工具'],
    items: [
      '新增百变小樱：AnyTLS 协议、华为云 / 腾讯云 BGP 专线，初级 200G/月 ¥25 起，另有初级/中级/高级三档特惠年付（¥188 / ¥388 / ¥588）与银河版 2000G/月。',
      '新增一分机场：100G 月付 ¥2 起、最高 20000 Mbps，另有 1000G / 5000G / 10000G 与 100G / 1000G / 5000G 不限时一次性包；已开「特惠年付」，依据是年付 ¥23.88（折合 ¥2/月）。',
      '代理工具条目新增「内核」字段（Mihomo / sing-box / Xray / 自有内核），卡片与详情页项目信息都会显示。',
    ],
  },
"""
log_src = log_src.replace("export const changelog: ChangelogEntry[] = [\n", entry, 1)
with open('src/data/changelog.ts', 'w', encoding='utf-8') as fh:
    fh.write(log_src)

print('OK')
