"""徽章 / 排序 / 动态图标相关的文本改动（幂等，重复跑不会叠加）。"""
import io


def rd(p):
    return io.open(p, encoding='utf-8').read()


def wr(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)


# ---------- 1. types：regular 字段 ----------
p = 'src/data/types.ts'
s = rd(p)
if 'regular?: boolean' not in s:
    s = s.replace(
        "  /** 站长推荐 */\n  featured?: boolean;",
        "  /** 站长推荐 */\n  featured?: boolean;\n"
        "  /**\n"
        "   * 常规/常驻标记：机场名后面挂「常规」徽章，卡片边框走青绿。\n"
        "   * 只是标记，随时可以关掉；排序权重最高（常规 > 热门 > 普通）。\n"
        "   */\n"
        "  regular?: boolean;",
        1,
    )
    wr(p, s)
    print('TYPES_OK')

# ---------- 2. sort：徽章优先排序 ----------
p = 'src/lib/sort.ts'
s = rd(p)
if 'sortByBadgeThenRank' not in s:
    s = s.rstrip() + """

/** 徽章权重：常规（常驻）0 > 热门（站长推荐）1 > 普通 2 */
export function badgeWeight(item: { regular?: boolean; featured?: boolean }): number {
  if (item.regular) return 0;
  if (item.featured) return 1;
  return 2;
}

/**
 * 列表排序：常规 > 热门 > 普通；组内先看 showcase（本期精选），再看 rank，最后按名字。
 * 组内不写 rank/showcase 的照旧走 A-Z。
 */
export function sortByBadgeThenRank<
  T extends Ranked & { regular?: boolean; featured?: boolean; showcase?: number },
>(list: readonly T[]): T[] {
  return [...list].sort(
    (a, b) =>
      badgeWeight(a) - badgeWeight(b) ||
      (a.showcase ?? 99) - (b.showcase ?? 99) ||
      rankOf(a) - rankOf(b) ||
      compareName(a.name, b.name)
  );
}
"""
    wr(p, s)
    print('SORT_OK')

# ---------- 3. 机场索引：付费列表改用徽章排序 ----------
p = 'src/data/airports/index.ts'
s = rd(p)
s = s.replace(
    "import { sortByRankThenName } from '../../lib/sort';",
    "import { sortByBadgeThenRank, sortByRankThenName } from '../../lib/sort';",
    1,
)
s = s.replace(
    "export const paidAirports: Airport[] = sortByRankThenName(",
    "export const paidAirports: Airport[] = sortByBadgeThenRank(",
    1,
)
s = s.replace(
    """// 排序在导出时统一交给 sortByRankThenName：
//   1) 写了 rank 的是「常用」，数字越小越靠前（如 naixi = 1）；
//   2) 没写 rank 的走 A-Z 自动排序，英文/数字整体在中文前面，中文按拼音。""",
    """// 排序在导出时统一交给 sortByBadgeThenRank：
//   1) 标了 regular（常规/常驻）的排最前，其次是 featured（热门/站长推荐），最后是普通机场；
//   2) 组内先看 showcase（本期精选序号），再看 rank（数字越小越靠前），最后 A-Z。""",
    1,
)
wr(p, s)

# ---------- 4. 数据：常规 / 热门 ----------
for slug in ('naixi', 'dingji', 'zaoan', 'hongxing'):
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if 'regular: true' not in s:
        if '  rank: ' in s:
            s = s.replace('  rank: ', '  regular: true,\n  rank: ', 1)
        else:
            s = s.replace('  category: ', '  regular: true,\n  category: ', 1)
        wr(p, s)

for slug in ('kitty', 'tag'):
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if 'featured: true' not in s:
        if '  rank: ' in s:
            s = s.replace('  rank: ', '  featured: true,\n  rank: ', 1)
        else:
            s = s.replace('  category: ', '  featured: true,\n  category: ', 1)
        wr(p, s)

# 常规机场原来的「站长推荐」标记去掉：两个徽章不叠加，常规优先
for slug in ('naixi', 'dingji', 'hongxing'):
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if '  featured: true,\n' in s:
        s = s.replace('  featured: true,\n', '', 1)
        wr(p, s)
print('DATA_OK')

# ---------- 5. 详情页徽章 ----------
p = 'src/pages/airports/[slug].astro'
s = rd(p)
if 'chip--hot' not in s:
    old = """          (isGone || airport.featured || airport.deal || tags.length > 0) && (
            <div class="detail-extra">
              {isGone && <span class="chip chip--gone">已跑路</span>}
              {airport.deal && <span class="chip chip--deal">特惠年付</span>}
              {airport.featured && <span class="chip chip--blue">站长推荐</span>}"""
    new = """          (isGone ||
            airport.regular ||
            airport.featured ||
            airport.deal ||
            tags.length > 0) && (
            <div class="detail-extra">
              {isGone && <span class="chip chip--gone">已跑路</span>}
              {airport.regular && (
                <span class="chip chip--regular">
                  <Icon name="check-circle" eager />
                  常规
                </span>
              )}
              {airport.featured && (
                <span class="chip chip--hot">
                  <Icon name="star" eager />
                  热门
                </span>
              )}
              {airport.deal && <span class="chip chip--deal">特惠年付</span>}"""
    assert old in s, '详情页徽章片段没匹配上'
    s = s.replace(old, new, 1)
    wr(p, s)
    print('SLUG_OK')

# ---------- 6. 首页「本期值得看」 ----------
p = 'src/pages/index.astro'
s = rd(p)
s = s.replace(
    "import { sortByRankThenName } from '../lib/sort';",
    "import { sortByBadgeThenRank, sortByRankThenName } from '../lib/sort';",
    1,
)
old = """// 「本期值得看」：featured（站长推荐）与 showcase（本期精选）合并，按 showcase 数字排，其次 rank、名称
const featuredAirports = [...paidAirports.filter((airport) => airport.featured || airport.showcase)]
  .sort(
    (a, b) =>
      (a.showcase ?? 99) - (b.showcase ?? 99) ||
      (a.rank ?? 999) - (b.rank ?? 999) ||
      a.name.localeCompare(b.name)
  )
  .slice(0, 6);"""
new = """// 「本期值得看」：常规 / 热门 / 本期精选（showcase）都算候选，组内按 showcase → rank → 名称
const featuredAirports = sortByBadgeThenRank(
  paidAirports.filter((airport) => airport.regular || airport.featured || airport.showcase)
).slice(0, 6);"""
if old in s:
    s = s.replace(old, new, 1)
    wr(p, s)
    print('HOME_OK')

# ---------- 7. 布局里挂播放器脚本 ----------
p = 'src/layouts/BaseLayout.astro'
s = rd(p)
if 'anim-icons' not in s:
    s = s.replace(
        "    <ImageZoom />\n    <script>",
        "    <ImageZoom />\n    <script>\n      import '../scripts/anim-icons';\n    </script>\n    <script>",
        1,
    )
    wr(p, s)
    print('LAYOUT_OK')

# ---------- 8. 样式 ----------
p = 'src/styles/global.css'
s = rd(p)
if 'chip--hot' not in s:
    s = s.rstrip() + """

/* ---------- 动态图标（useAnimations / Lottie，MIT） ---------- */
/* :where 把权重压到 0，父级/尺寸类原来怎么定还是怎么定，这里只做兜底 */
:where(.anim-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  flex: none;
  width: 1em;
  height: 1em;
  color: inherit;
}

:where(.anim-icon) > svg,
:where(.anim-icon) .anim-icon__stage,
:where(.anim-icon) .anim-icon__stage > svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* Lottie 渲染出来的形状是黑色描边，统一跟着文字色走 */
.anim-icon svg path,
.anim-icon svg circle,
.anim-icon svg rect,
.anim-icon svg line,
.anim-icon svg polyline,
.anim-icon svg polygon,
.anim-icon svg ellipse {
  stroke: currentColor;
}

/* ---------- 机场徽章：常规 / 热门 ---------- */
.chip--regular {
  border: 1px solid rgba(18, 165, 148, 0.28);
  background: rgba(18, 165, 148, 0.1);
  color: #0d8a78;
  font-weight: 500;
}

.chip--hot {
  border: 1px solid transparent;
  background: linear-gradient(135deg, #ff8a3d 0%, #ff3d2e 55%, #ff2d55 100%);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(255, 71, 45, 0.28);
}

.chip--hot .anim-icon,
.chip--regular .anim-icon {
  width: 13px;
  height: 13px;
  margin-right: 2px;
}

/* 卡片边框跟着徽章走：常规走青绿，热门走橙红 */
.card--regular {
  border-color: rgba(18, 165, 148, 0.24);
}

.card--hot {
  border-color: rgba(255, 77, 45, 0.3);
}

@media (hover: hover) and (pointer: fine) {
  .card--regular:hover {
    border-color: rgba(18, 165, 148, 0.5);
    box-shadow: 0 12px 30px rgba(18, 165, 148, 0.12);
  }

  .card--hot:hover {
    border-color: rgba(255, 77, 45, 0.55);
    box-shadow: 0 12px 30px rgba(255, 77, 45, 0.14);
  }
}
"""
    wr(p, s)
    print('CSS_OK')

# ---------- 9. 更新日志 ----------
p = 'src/data/changelog.ts'
s = rd(p)
if '常规/热门」徽章' not in s:
    entry = """  {
    date: '2026-12-06',
    title: '机场加了「常规 / 热门」徽章，图标全部换成动态图标',
    tags: ['机场', '站点'],
    items: [
      '机场名后面新增两枚徽章：常规（常驻机场，青绿细边框）与热门（站长推荐，橙红渐变 + 星星动画），卡片边框跟着徽章走。',
      '排序改为「常规 > 热门 > 普通」，组内仍按本期精选序号与 rank 排；常规和热门都能在数据里单独开关。',
      '全站图标换成 useAnimations（MIT）的动态图标：静态帧同源不跳动，鼠标悬停 / 键盘聚焦才播放，热门徽章进入视口自动播；系统开了「减少动态效果」就保持静止。',
      '动态图标按需加载：页面初始不下载播放器，第一次悬停才拉，省流量。',
    ],
  },
"""
    s = s.replace('export const changelog: ChangelogEntry[] = [\n',
                  'export const changelog: ChangelogEntry[] = [\n' + entry, 1)
    wr(p, s)
    print('CL_OK')

print('DONE')
