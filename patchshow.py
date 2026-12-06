import io, re, sys

def rd(p):
    return io.open(p, encoding='utf-8').read()

def wr(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)

# 1. types: showcase
p = 'src/data/types.ts'
s = rd(p)
if 'showcase?: number' not in s:
    s = s.replace("  /** 站长推荐 */\n  featured?: boolean;",
                  "  /** 站长推荐 */\n  featured?: boolean;\n  /** 首页「本期值得看」顺序：数字越小越靠前；有 featured 的也会进这块，不写 showcase 的排在后面 */\n  showcase?: number;", 1)
    wr(p, s)
    print('TYPES_OK')

# 2. index.astro 排序
p = 'src/pages/index.astro'
s = rd(p)
old = 'const featuredAirports = sortByRankThenName(paidAirports.filter((airport) => airport.featured)).slice(0, 6);'
new = '''// 「本期值得看」：featured（站长推荐）与 showcase（本期精选）合并，按 showcase 数字排，其次 rank、名称
const featuredAirports = [...paidAirports.filter((airport) => airport.featured || airport.showcase)]
  .sort(
    (a, b) =>
      (a.showcase ?? 99) - (b.showcase ?? 99) ||
      (a.rank ?? 999) - (b.rank ?? 999) ||
      a.name.localeCompare(b.name)
  )
  .slice(0, 6);'''
if old in s:
    s = s.replace(old, new, 1)
    wr(p, s)
    print('INDEX_OK')
else:
    print('INDEX_SKIP' if 'showcase ?? 99' in s else 'INDEX_FAIL')

# 3. apex：去掉站长推荐，本期值得看第 3
p = 'src/data/airports/apex.ts'
s = rd(p)
if '\n  featured: true,' in s:
    s = s.replace('\n  featured: true,', '', 1)
    wr(p, s)
    print('APEX_BADGE_OK')
if 'showcase:' not in s:
    s = rd(p)
    s = s.replace('  rank: 1,', '  rank: 1,\n  showcase: 3,', 1)
    wr(p, s)
    print('APEX_SC_OK')

# 4. kitty / tag 进本期值得看
for slug, num in (('kitty', 1), ('tag', 2)):
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if 'showcase:' in s:
        print(slug.upper(), 'SKIP')
        continue
    m = re.search(r'^  rank: \d+,\n', s, re.M)
    if m:
        s = s[:m.end()] + '  showcase: %d,\n' % num + s[m.end():]
    else:
        s = s.replace('  category: ', '  showcase: %d,\n  category: ' % num, 1)
    wr(p, s)
    print(slug.upper(), 'OK')

# 5. changelog
cl = 'src/data/changelog.ts'
d = rd(cl)
if '本期值得看换成 kitty、TAG、Apex' not in d:
    entry = '''  {
    date: '2026-12-06',
    title: '本期值得看换成 kitty、TAG、Apex',
    tags: ['机场'],
    items: [
      'Apex Network 去掉「站长推荐」角标，本期值得看也不再排第一。',
      '本期值得看新增排序字段 showcase：kitty 第 1、TAG 第 2、Apex Network 第 3，后面仍是原来的推荐机场。',
      '排序字段与列表的 rank 分开，不动机场列表和筛选结果里的顺序。',
    ],
  },
'''
    anchor = 'export const changelog: ChangelogEntry[] = [\n'
    if anchor in d:
        d = d.replace(anchor, anchor + entry, 1)
        wr(cl, d)
        print('CL_OK')
    else:
        print('CL_FAIL')

print('DONE')
