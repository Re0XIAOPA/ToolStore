import io, re

def rd(p):
    return io.open(p, encoding='utf-8').read()

def wr(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)

# ---------- 1. types: prices / nodes ----------
p = 'src/data/types.ts'
s = rd(p)
if 'prices?:' not in s:
    s = s.replace(
        "  /** 是否标「推荐」 */\n  recommended?: boolean;",
        "  /** 分周期价格，如 [{ cycle: '月付', price: '¥ 16.90' }]；写了就在「购买方式」里带上各周期价 */\n  prices?: Array<{ cycle: BillingCycle; price: string }>;\n  /** 这一档的节点概况，如 65 节点 · 23 个地区；写不写都行 */\n  nodes?: string;\n  /** 是否标「推荐」 */\n  recommended?: boolean;",
        1,
    )
    wr(p, s)
    print('TYPES_OK')

# ---------- 2. 详情页渲染 ----------
p = 'src/pages/airports/[slug].astro'
s = rd(p)
if 'priceOf' not in s:
    s = s.replace(
        "const plans = airport.plans ?? [];",
        "const plans = airport.plans ?? [];\nconst priceOf = (plan: (typeof plans)[number], cycle: string) =>\n  plan.prices?.find((item) => item.cycle === cycle)?.price;",
        1,
    )
    s = s.replace(
        """                          <td>{plan.traffic ?? '—'}</td>""",
        """                          <td>
                            {plan.traffic ?? '—'}
                            {plan.nodes && <span class="plan-sub">{plan.nodes}</span>}
                          </td>""",
        1,
    )
    s = s.replace(
        """                              <span class="billing">
                                {plan.billing.map((cycle) => (
                                  <span>{cycle}</span>
                                ))}
                              </span>""",
        """                              <span class="billing">
                                {plan.billing.map((cycle) => (
                                  <span>
                                    {cycle}
                                    {priceOf(plan, cycle) && ` ${priceOf(plan, cycle)}`}
                                  </span>
                                ))}
                              </span>""",
        1,
    )
    s = s.replace(
        """                                <span class="billing">
                                  {plan.billing.map((cycle) => (
                                    <span>{cycle}</span>
                                  ))}
                                </span>""",
        """                                <span class="billing">
                                  {plan.billing.map((cycle) => (
                                    <span>
                                      {cycle}
                                      {priceOf(plan, cycle) && ` ${priceOf(plan, cycle)}`}
                                    </span>
                                  ))}
                                </span>""",
        1,
    )
    wr(p, s)
    print('SLUG_OK' if 'priceOf(plan, cycle)' in s else 'SLUG_PARTIAL')

# ---------- 3. 狗狗加速数据补全 ----------
open('src/data/airports/gougou.ts', 'w', encoding='utf-8').write('''import type { Airport } from '../types';

const gougou: Airport = {
  slug: 'gougou',
  name: '狗狗加速',
  tagline: '四档流量套餐，AnyTLS / Hysteria2 多协议',
  description: [
    '套餐按月流量分四档：标准 160 GB、高级 200 GB、豪华 500 GB、团队 5 TB。标准档限速 100 Mbps，高级与豪华不限速；节点随档位扩张，从 23 个国家 / 65 个节点到 30 个国家 / 85 个节点，四档均支持续费。',
    '协议同时提供 AnyTLS、Hysteria2、Mieru、Naive 与 VMess，全平台客户端通用。半年付、年付有折扣，多人共享会被封号；当月流量用完需买流量重制包，流量在订单日清空。',
  ],
  logo: '/images/airports/gougou.png',
  mark: { text: '狗', from: '#ff9966', to: '#ff5e62' },
  category: 'paid',
  lines: ['relay'],
  tags: ['多协议', '不限速', '可续费', '直连为主'],
  site: 'https://go.dginv.click/#/register?code=FdXt0gA2',
  protocols: ['AnyTLS', 'Hysteria2', 'Mieru', 'Naive', 'VMess'],
  plans: [
    {
      name: '标准套餐',
      traffic: '160 GB / 月',
      nodes: '65 节点 · 23 个地区 · 159 个出口 IP',
      price: '¥ 16.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 16.90' },
        { cycle: '半年付', price: '¥ 94.90' },
        { cycle: '年付', price: '¥ 179.90' },
      ],
      billing: ['月付', '半年付', '年付'],
      speed: '限速 100 Mbps',
      devices: '2 台',
    },
    {
      name: '高级套餐',
      traffic: '200 GB / 月',
      nodes: '76 节点 · 24 个地区 · 166 个出口 IP',
      price: '¥ 24.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 24.90' },
        { cycle: '半年付', price: '¥ 129.90' },
        { cycle: '年付', price: '¥ 239.90' },
      ],
      billing: ['月付', '半年付', '年付'],
      speed: '不限速',
      devices: '3 台',
      recommended: true,
    },
    {
      name: '豪华套餐',
      traffic: '500 GB / 月',
      nodes: '85 节点 · 30 个地区 · 176 个出口 IP',
      price: '¥ 39.90 起 / 月',
      prices: [
        { cycle: '月付', price: '¥ 39.90' },
        { cycle: '季付', price: '¥ 109.90' },
        { cycle: '半年付', price: '¥ 199.90' },
        { cycle: '年付', price: '¥ 359.90' },
        { cycle: '两年付', price: '¥ 599.90' },
      ],
      billing: ['月付', '季付', '半年付', '年付', '两年付'],
      speed: '不限速',
      devices: '5 台',
    },
    {
      name: '团队使用套餐',
      traffic: '5 TB / 月',
      nodes: '85 节点 · 30 个地区 · 176 个出口 IP',
      price: '¥ 1,024.90 / 月',
      prices: [{ cycle: '月付', price: '¥ 1,024.90' }],
      billing: ['月付'],
      speed: '不限速、不限请求量',
      devices: '不限人数与设备',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/gougou-plan.png', alt: '狗狗加速套餐截图' },
  ],
  reports: [],
  updated: '2026-12-06',
};

export default gougou;
''')
print('GOUGOU_OK')

# ---------- 4. 排序：常驻在前，Apex 不再排第一 ----------
ranks = {'naixi': 1, 'dingji': 2, 'zaoan': 3, 'hongxing': 4, 'tag': 5, 'kitty': 6, 'apex': 7}
for slug, n in ranks.items():
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if re.search(r'^  rank: \d+,\n', s, re.M):
        s = re.sub(r'^  rank: \d+,\n', '  rank: %d,\n' % n, s, count=1, flags=re.M)
    else:
        s = re.sub(r'^(  category: )', '  rank: %d,\n\\1' % n, s, count=1, flags=re.M)
    wr(p, s)

# 首页本期值得看：奶昔 → 顶级 → 红杏 → TAG → kitty → Apex
show = {'naixi': 1, 'dingji': 2, 'hongxing': 3, 'tag': 4, 'kitty': 5, 'apex': 6}
for slug, n in show.items():
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    if re.search(r'^  showcase: \d+,\n', s, re.M):
        s = re.sub(r'^  showcase: \d+,\n', '  showcase: %d,\n' % n, s, count=1, flags=re.M)
    else:
        s = re.sub(r'^(  rank: \d+,\n)', '\\1  showcase: %d,\n' % n, s, count=1, flags=re.M)
    wr(p, s)
print('ORDER_OK')

# ---------- 5. 更新日志 ----------
cl = 'src/data/changelog.ts'
d = rd(cl)
if '精选改回常驻机场打头' not in d:
    entry = '''  {
    date: '2026-12-06',
    title: '狗狗加速套餐补全，精选改回常驻机场打头',
    tags: ['机场'],
    items: [
      '狗狗加速按官网补齐四档套餐：标准 160 GB、高级 200 GB、豪华 500 GB、团队 5 TB，含各周期价格、速率、设备数与节点规模；协议改为 AnyTLS / Hysteria2 / Mieru / Naive / VMess。',
      '套餐支持分周期标价，「购买方式」里会带上各档实际价格；每档节点规模也会显示。',
      '本期值得看与机场列表都改回常驻机场打头：奶昔、顶级、早安云、红杏在前，Apex 不再排第一。',
    ],
  },
'''
    anchor = 'export const changelog: ChangelogEntry[] = [\n'
    d = d.replace(anchor, anchor + entry, 1)
    wr(cl, d)
    print('CL_OK')

# 卡片：购买方式每个周期一行 + 新增节点行
p = 'src/pages/airports/[slug].astro'
s = rd(p)
if 'billing billing--rows' not in s:
    s = s.replace(
        """                              <dd>
                                <span class="billing">""",
        """                              <dd>
                                <span class="billing billing--rows">""",
        1,
    )
    s = s.replace(
        """                        {
                          plan.devices && (
                            <div class="row">
                              <dt>支持设备</dt>""",
        """                        {
                          plan.nodes && (
                            <div class="row">
                              <dt>节点</dt>
                              <dd>{plan.nodes}</dd>
                            </div>
                          )
                        }
                        {
                          plan.devices && (
                            <div class="row">
                              <dt>支持设备</dt>""",
        1,
    )
    wr(p, s)
    print('SLUG_CARD_OK')

# CSS：竖向排列，避免各周期价挤成一行
p = 'src/styles/global.css'
s = rd(p)
if '.billing--rows' not in s:
    s = s.replace(
        """.plan-card__meta dd {""",
        """.plan-card__meta .billing--rows {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.plan-card__meta .billing--rows span {
  white-space: nowrap;
}

.plan-card__meta dd {""",
        1,
    )
    wr(p, s)
    print('CSS_OK')

# ---------- 6. 列表排序：常驻机场打头 ----------
final_ranks = {'naixi': 1, 'dingji': 2, 'zaoan': 3, 'hongxing': 4, 'kuromis': 8, 'ronancat': 9, 'tag': 10, 'kitty': 11, 'apex': 12}
for slug, n in final_ranks.items():
    p = 'src/data/airports/%s.ts' % slug
    s = rd(p)
    s = re.sub(r'^  rank: \d+,\n', '  rank: %d,\n' % n, s, count=1, flags=re.M)
    wr(p, s)
print('RANK_OK')
print('DONE')
