# airports 数据说明

机场数据按 slug 拆成一机场一文件：`src/data/airports/<slug>.ts`，类型定义见 `types.ts` 的 `Airport`。
所有文件在 `src/data/airports/index.ts` 里按顺序汇总，页面统一从 `src/data/airports.ts`（barrel）导入，不用改页面。

**总原则：必填只有 5 项，其余字段不写就不显示。**不要写 `''`、`[]` 或“暂无数据”“暂未整理”之类的占位文案——页面会整块跳过。

## 新增机场（完整流程）

1. **准备素材**：图标放 `public/images/airports/<slug>.png`（正方形、最长边 512）；套餐截图/测速报告放 `public/images/airports-imgs/`，文件名带 slug 便于对照。
2. **确定主线类**：先判断这家机场属于哪一档，`lines` **只写一种**（专线 > 中转 > 直连）：
   - `dedicated` 专线：IEPL / IPLC / BGP 专线传输
   - `relay` 中转：国内中转落地境外
   - `direct` 直连：三网直连 / CN2GIA / 9929 / CMIN2 / 海外直连
   免费机场写 `lines: []`（不显示线路标签）。
3. **节点与文案对齐**：`nodes[].route` 必须与主线路同档，别出现「专线机场 + 中转节点」这种自相矛盾；`tags` 里不要再写「中转 / 专线 / 一线机场」这类和 `lines` 重复的词。
4. **新建文件**：`src/data/airports/<slug>.ts`，默认导出一个带类型的对象：

```ts
import type { Airport } from '../types';

const example: Airport = {
  slug: 'example',
  name: '示例机场',
  tagline: '一句话定位',
  description: ['第一段介绍', '第二段介绍'],
  logo: '/images/airports/example.png',
  mark: { text: '示', from: '#4b6cb7', to: '#182848' },
  category: 'paid',
  lines: ['relay'],
  site: 'https://example.com/?code=xxx',
  updated: '2026-12-01',
  nodes: [
    { code: 'HK', region: '香港', count: 20, route: '中转', multiplier: '1x' },
    { code: 'JP', region: '日本', count: 10, route: '中转', multiplier: '1x' },
  ],
  plans: [{ name: '基础版', traffic: '200 GB / 月', price: '¥ 25 起', billing: ['月付', '季付'], devices: '3 台' }],
};

export default example;
```

5. **接入索引**：在 `src/data/airports/index.ts` 顶部 `import example from './example';`，再把 `example` 插进 `airportList`（顺序不决定展示位置；要置顶写 `rank`）。
6. **验收**：
   - `npm run check` 0 error
   - `npm run dev` 打开 `/airports/example`：标题、线路标签、节点国旗与数量、套餐、截图折叠区都正常
   - 打开 `/airports`：写了 `rank` 的在最前，其余按 A-Z（英文/数字在中文前面，中文按拼音）；`featured` 只影响「站长推荐」角标，不影响排序
7. **删除机场**：删文件 → 删 `index.ts` 里的 import → 删 `airportList` 里那一行。

## 新增机场常见坑

- **`updated` 不参与排序**，只是「最近校对」；排序 = `rank`（常用，数字越小越靠前）+ A-Z 自动排序，不要再加 `sort` / `order` 字段。
- **不要写空占位**：`description: []`、`tags: []`、「暂无数据」都会让页面白占一块，直接不写。
- **截图折叠默认收起**，想让某个机场默认展开，写 `planShotsOpen: true` / `reportsOpen: true`；报告没有数据时折叠区不出现。
- **节点 `count`** 是「该地区这一类节点有多少条」，不写按 1 条显示；国旗由 `code`（ISO 两位码）驱动，写错就不显示国旗。
- **免费机场** `category: 'free'` 且 `lines: []`，别在 `/airports` 付费列表里混入。


## 字段速查

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `slug` | ✅ | URL 片段，`/airports/naixi`。只能小写字母、数字、连字符，全局唯一 |
| `name` | ✅ | 机场中文名，用于卡片标题、详情页 H1 |
| `category` | ✅ | `'paid'` 付费 / `'free'` 免费，决定归类到 `/airports` 还是 `/airports/free` |
| `site` | ✅ | 官网 / 带邀请码的注册链接，外链打开 |
| `updated` | ✅ | 最近校对日期 `YYYY-MM-DD`，显示在“快速信息” |
| `logo` | 可选 | 官方图标路径，如 `/images/airports/naixi.png`。有就用真图标（无边框圆角底板） |
| `mark` | 条件必填 | 字母色块兜底，`{ text, from, to }`。**有 `logo` 可以不写**；没 `logo` 就写，否则退回名称首字 + 中性灰 |
| `tagline` | 可选 | 一句话定位，显示在卡片副标题与详情页副标题 |
| `description` | 可选 | 说明段落数组，每项一段。卡片摘要取第一段，详情页整段渲染 |
| `lines` | 可选 | 线路类型，只写一种：`'dedicated'` 专线 / `'relay'` 中转 / `'direct'` 直连（优先级 专线 > 中转 > 直连）。不写则只显示“付费机场/免费机场” |
| `featured` | 可选 | `true` = 站长推荐，卡片加推荐角标 |
| `rank` | 可选 | 常用权重，数字越小越靠前（如 `rank: 1`）。不写就走 A-Z 自动排序 |
| `deal` | 可选 | `true` = 进入「特惠年付」筛选，需人工确认年付折合月价明显划算 |
| `dealNote` | 可选 | 特惠年付依据，一句话，如 `年付 ¥15.6/月 · 200G` |
| `tags` | 可选 | 标签数组，显示为 chip。与 `featured` 互相独立，推荐不依赖 tags |
| `promo` / `promos` | 可选 | 官方优惠码，单个写 `promo`、多个写 `promos`，见下文。**没有官方码就不要写这个字段** |
| `channel` | 可选 | 官方 Telegram 频道链接 |
| `group` | 可选 | 官方群组链接 |
| `nodes` | 可选 | 节点列表，不写则不显示“节点与线路”区块及“节点”信息 |
| `protocols` | 可选 | 协议数组（Shadowsocks / VMess / Trojan / Hysteria2 / VLESS / TUIC 等）。页面只在“基本信息”与“快速信息”里各显示一次，**不要额外再写 chip 行** |
| `plans` | 可选 | 套餐数组，不写则不显示“套餐信息”区块 |
| `planShots` | 可选 | 套餐价目表截图，`{ src, alt? }` |
| `gallery` | 可选 | 页面截图（官网 / 后台预览，App Store 式一行），支持图片与视频、按系统分组。字段与示例见 [gallery.README.md](./gallery.README.md) |
| `planShotsOpen` | 可选 | 套餐截图折叠区默认是否展开，`true` 展开；不写或 `false` 都默认收起 |
| `reports` | 可选 | 测速 / 测试报告截图，`{ src, alt? }`，不写则不显示“测试报告”区块 |
| `reportsOpen` | 可选 | 测试报告折叠区默认是否展开，`true` 展开；不写或 `false` 都默认收起 |

## 子字段

`nodes[]`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `code` | 可选 | ISO 3166-1 alpha-2 地区代码，如 `HK`、`JP`、`US`，大小写不限（`hk`/`HK`/`Hk` 都认）。写了就在地区名前显示国旗；不写则只显示名称。代码必须在 `public/images/flags/` 里有同名 SVG，否则不显示（不会破图） |
| `region` | ✅ | 地区名称，如 `香港`、`日本`、`美国`，是这一行的主信息 |
| `count` | 可选 | 这一行代表多少条节点。香港 23 条就写 `count: 23`，表格里显示「香港 × 23」，不用把 23 条逐个列出来；不写按 1 条处理。**不同线路 / 协议 / 倍率要分开写行**（例如香港 IEPL 1x 与香港中转 2x 是两行，各自带 count） |
| `route` | 可选 | 接入方式，如 `IEPL 专线`、`中转`、`直连`。不写显示 `—` |
| `protocol` | 可选 | 该线路使用的协议，如 `Hysteria2`、`VLESS · XTLS-RPRX-VISION`。任一节点写了协议，表格会自动多出「协议」列 |
| `multiplier` | 可选 | 倍率，如 `'1x'`、`'1.5x'`。不写按 `1x` |

> 国旗资源：`public/images/flags/` 下已内置 `flag-icons` 全套 4:3 SVG（271 个，覆盖 ISO 国家/地区代码，另有 `eu`、`un`、`asean` 等标识）。合法代码清单在 `src/data/flags.ts`，工具函数 `src/lib/flag.ts`，**全部 271 个代码的中英文对照见 `src/data/flags.README.md`**。常用对照：`CN` 中国、`HK` 香港、`TW` 台湾、`MO` 澳门、`JP` 日本、`KR` 韩国、`SG` 新加坡、`US` 美国、`GB` 英国、`DE` 德国、`NL` 荷兰、`CA` 加拿大、`AU` 澳大利亚、`MY` 马来西亚、`TH` 泰国、`VN` 越南、`TR` 土耳其、`RU` 俄罗斯、`IN` 印度。
> 「全球多地区」这类聚合节点没有单一国旗，直接不写 `code`。

### 倍率怎么写

倍率是**字符串**，照官方后台写多少就是多少，不加单位也不换算：

```ts
{ code: 'HK', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x' },
{ code: 'HK', region: '香港', route: '中转', multiplier: '2x' },
{ code: 'US', region: '美国', route: 'CN2GIA', multiplier: '1.5x' },
{ code: 'JP', region: '日本', route: '直连', multiplier: '0.5x' },
{ code: 'SG', region: '新加坡', route: 'IEPL 专线' },     // 不写 = 按 1x 显示
```

- 标准值：`'1x'`、`'1.5x'`、`'2x'`、`'0.5x'`（0.5 一般不写 `0.5` 而是 `0.5x`）。
- 区间写法照官方，如 `'1x — 3x'`。
- 不写 `multiplier` 时页面按 `1x` 显示；写数字不加 `x`（如 `1.5`）不算错，但建议统一带 `x`。

## 排序规则

排序在 `src/data/airports/index.ts` 导出时统一计算，实现见 `src/lib/sort.ts`，两级：

1. **常用（手动权重）**：条目写 `rank: 1`、`rank: 2`……数字越小越靠前；不写 `rank` 的视为无限大，全部排在写了的后面。当前 `rank` 前五：`naixi` → `tag` → `kuromis` → `kitty` → `ronancat`。
2. **自动排序（A-Z）**：`rank` 相同或都没写时按 `name` 排：
   - 先分桶：**英文/数字整体排在中文前面**，不看首字母是否相同；
   - 桶内英文按小写字符串比较（数字在字母前），中文按不带声调的全拼比较（`慈善 ci` < `顶级 ding` < `狗狗 gou` < `快雷 kuai` < `一元 yiyuan` < `游隼 you` < `云安 yun` < `早安 zao`）；
   - 两边都参与排序时，"开开心心 (kai)" 与 "kuabi" 这种**同为首字母 k** 的情况，因为英文桶优先，结果固定是 `kuabi` 在前；只有同为中文条目（如 `快雷 kua` 与 `开开 kai`）才回到 `kai` < `kua` 的拼音比较。

`airportList` 只决定「收录谁、付费还是免费」，数组位置不再影响顺序；付费与免费仍然各自排序、分两个页面。`featured: true` 只控制“站长推荐”角标，不影响列表顺序；`updated` 只是“最近校对日期”。

> 不要用 `localeCompare('zh-CN')` 替代这套逻辑：实测 `'开开心心'.localeCompare('kuabi','zh-CN')` 返回 `-1`（走拼音，中文在前），与“英文优先”的预期相反，且中英混排在 Node 与浏览器间结果并不一致。

`plans[]`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 套餐名 |
| `traffic` | 可选 | 流量，如 `200 GB / 31 天` |
| `price` | 可选 | 参考价，如 `¥ 71 起 / 31 天`；不写显示“价格以官网为准” |
| `billing` | 可选 | 购买周期数组：`月付 / 季付 / 半年付 / 年付 / 两年付 / 一次性 / 按量`。不写则“购买方式”整行/整格不显示 |
| `speed` | 可选 | 速率，如 `最高 2000 Mbps` |
| `devices` | 可选 | 设备数，如 `2 台` |
| `recommended` | 可选 | `true` 加“推荐”角标 |

`promo` / `promos`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `code` | ✅ | 优惠码本身，如 `NAIXI10` |
| `name` | 可选 | 优惠码名称，如 `8 折优惠码`；不写就显示「优惠码」 |
| `note` | 可选 | 优惠说明，如 `首单 9 折` |
| `start` | 可选 | 生效时间，`2026-12-01` 或 `2026-12-01 08:00`；不写表示立即可用 |
| `end` | 可选 | 失效时间，`2026-12-31` 或 `2026-12-31 23:59`；只写日期时按当天 23:59:59 失效 |
| `until` | 可选 | 旧字段，等同 `end` |

- 一个优惠码写 `promo`，多个写 `promos: [{...}, {...}]`；两者可以同时写，页面会合并成一行一个。
- 有效期是**纯静态 + 访问者本地时间**判断：构建时不做计算，页面打开后由一小段脚本比对当前时间，过期整行（名称、码、说明）加删除线并标「已过期」，还没到开始时间标「未开始」。页面停留超过一分钟会重新判定，无需部署。
- 只写 `end` 不写 `start`：从现在起算，到 `end` 失效；只写 `start` 不写 `end`：到 `start` 才生效，之后长期有效。

```ts
promos: [
  { name: '8 折优惠码', code: 'WUHADSK', note: '全场套餐通用', end: '2026-12-31' },
  { name: '9 折优惠码', code: 'WUaDSK', note: '续费可用', start: '2026-12-20', end: '2027-01-31' },
],
```

优惠码落在两处：详情页右上角「最近校对」下方的优惠码卡片（一条一个，含名称、码、说明与有效期），以及机场卡片上的「优惠码」小标签。

## 示例 1：信息很全的机场

```ts
// src/data/airports/naixi.ts
import type { Airport } from '../types';

const naixi: Airport = {
  slug: 'naixi',
  name: '奶昔机场',
  tagline: 'BGP 接入 + 专线传输的高端机场',
  description: [
    '佩奇家主站机场，一家以 IEPL 专线传输为主的高端机场，成立已有三年多。机场主比较佛系，机场是公司副业，因此整体风格偏稳健，长期在线。',
    '国内走 BGP 多线接入，出口为 IEPL 专线传输，晚高峰表现稳定。套餐按流量分档，支持 2 台设备起，适合日常流媒体与办公使用。如需更激进的线路，可关注他们家的副机场 AmyTelecom。',
  ],
  logo: '/images/airports/naixi.png',
  mark: { text: '奶', from: '#f8a5c2', to: '#e0567e' },
  category: 'paid',
  lines: ['dedicated'],
  featured: true,
  tags: ['高端机场', '稳定', '高速'],
  site: 'https://naiixi.com/signupbyemail.aspx?MemberCode=xxxx',
  promo: { code: 'NAIXI10', name: '9 折优惠码', note: '首单 9 折', end: '2026-12-31' },
  nodes: [
    { code: 'HK', region: '香港', route: 'IEPL 专线', multiplier: '1x' },
    { code: 'JP', region: '日本', route: 'IEPL 专线', multiplier: '1x' },
    { code: 'US', region: '美国', route: 'IEPL 专线', multiplier: '1.5x' },
  ],
  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],
  plans: [
    {
      name: 'Smart Access Air',
      traffic: '200 GB / 31 天',
      price: '¥ 71 起 / 31 天',
      billing: ['月付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '2 台',
    },
    {
      name: 'Smart Access',
      traffic: '500 GB / 31 天',
      price: '¥ 117.46 起 / 31 天',
      billing: ['月付', '半年付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '2 台',
      recommended: true,
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/naixi-report.png', alt: '奶昔机场套餐与增值服务价目表' },
  ],
  reports: [],
  updated: '2026-11-30',
};

export default naixi;
```

上面的 `reports: []` 其实可以直接删掉，效果一样（不显示）。同理 `planShots` 若没有图就省掉。

下面几个示例只写对象本体，落成文件时套上 `import type { Airport } from '../types'`、`const <slug>: Airport = { ... }` 和 `export default <slug>`。

## 示例 2：最小可用的机场（只写必填）

```ts
{
  slug: 'minimal',
  name: '极简机场',
  category: 'paid',
  site: 'https://example.com/register?code=xxxx',
  updated: '2026-12-01',
}
```

渲染结果：卡片只有图标（名称首字灰块）+ 名称，没有副标题、没有摘要、没有底部“N 个地区 · 套餐 M 档”那行；详情页只有 kicker、H1、官网按钮和“快速信息”里的“更新”一行。

## 示例 3：无 logo 用字母色块

```ts
{
  slug: 'kitty',
  name: 'Kitty',
  category: 'paid',
  site: 'https://kitty.fo/',
  mark: { text: 'K', from: '#f9a8d4', to: '#db2777' },
  updated: '2026-11-30',
}
```

## 示例 4：只写部分字段（不写整个区块）

```ts
{
  slug: 'partial',
  name: '部分字段机场',
  tagline: '只列节点，不列套餐',
  category: 'paid',
  logo: '/images/airports/partial.png',
  site: 'https://example.com/',
  nodes: [
    { code: 'SG', region: '新加坡' },                  // 不写 route 显示 —
    { code: 'HK', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x' },  // 23 条同规格节点合成一行
    { code: 'US', region: '美国', route: '中转', multiplier: '1.5x' },
  ],
  plans: [
    { name: '基础版', price: '¥ 20 / 月' },     // 流量/速率/设备不写就不显示
    { name: '进阶版', traffic: '300 GB', billing: ['月付', '年付'] },
  ],
  updated: '2026-12-01',
}
```

## 示例 5：全字段案例（Airport 的每个字段都出现一次）

复制下面整段改成自己的文件即可。图片先用现有素材占位，实际替换成 `demo-*` 文件；字段顺序与 `types.ts` 保持一致，方便逐项对照。

```ts
// src/data/airports/demo.ts
import type { Airport } from '../types';

const demo: Airport = {
  slug: 'demo',
  name: '示例机场',
  tagline: '一句话写清线路与定位',
  description: [
    '第一段：背景、线路类型、成立时间、稳定性。',
    '第二段：适合谁、有什么限制、和同类相比的区别。',
  ],

  // 图标：有 logo 时可以不写 mark；只有没有 logo 时才用 mark 渐变块兜底
  logo: '/images/airports/naixi.png',
  mark: { text: '示', from: '#4b6cb7', to: '#182848' },

  category: 'paid',
  lines: ['dedicated'], // 只选一种：dedicated / relay / direct；节点的 route 要同档
  featured: true,
  deal: true, // true 才进入列表的「特惠年付」筛选
  dealNote: '年付 ¥15.6/月 · 200 GB',
  tags: ['IEPL', '流媒体', 'ChatGPT'],

  // 入口与官方联系方式；没有官方优惠码 / 群组就不要写 promo / channel / group
  site: 'https://example.com/register?code=DEMO',
  promo: { code: 'DEMO20', note: '首单 8 折', until: '2026-12-31' },
  channel: 'https://t.me/example_channel',
  group: 'https://t.me/example_group',

  // 节点：同地区、同线路、同倍率才合并成一行；无单一国旗的聚合节点不写 code
  nodes: [
    { code: 'HK', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x', protocol: 'Hysteria2' },
    { code: 'JP', region: '日本', count: 10, route: 'IEPL 专线', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'US', region: '美国', count: 24, route: 'IEPL 专线', multiplier: '1.5x', protocol: 'Hysteria2' },
    { region: '全球聚合', count: 5, route: 'IEPL 专线', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
  ],

  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'],

  // 套餐：字段不写就不显示；billing 还可写「一次性」「按量」
  plans: [
    {
      name: '基础版',
      traffic: '200 GB / 31 天',
      price: '¥ 25 / 月',
      billing: ['月付', '季付', '半年付', '年付', '两年付'],
      speed: '最高 1000 Mbps',
      devices: '2 台',
    },
    {
      name: '进阶版',
      traffic: '500 GB / 31 天',
      price: '¥ 55 / 月',
      billing: ['月付', '年付'],
      speed: '最高 2000 Mbps',
      devices: '5 台',
      recommended: true,
    },
  ],

  // 价目表长截图：默认收起，planShotsOpen 控制是否默认展开
  planShots: [
    { src: '/images/airports-imgs/naixi-plans.webp', alt: '套餐价目表（示例图）' },
  ],
  planShotsOpen: true,

  // 测速 / 测试报告：没有数据就整个字段删掉；reportsOpen 控制默认展开
  reports: [
    { src: '/images/airports-imgs/naixi-report.png', alt: '晚高峰测速（示例图）' },
  ],
  reportsOpen: true,

  // 页面截图：机场官网 / 套餐页 / 后台；视频卡加 video + poster
  gallery: {
    layout: 'row',
    autoPlatform: false, // 只有 layout: 'platform' 时才需要这个开关
    shots: [
      { src: '/images/airports-imgs/fscloud-1.png', alt: '官网首页（示例图）' },
      { src: '/images/airports-imgs/fscloud-2.png', alt: '套餐页（示例图）' },
      { src: '/images/airports-imgs/fscloud-3.png', alt: '用户后台（示例图）' },
    ],
  },

  updated: '2026-12-01',
};

export default demo;
```

几点补充：

- **视频卡**：把其中一条改成 `{ src: '/images/airports-imgs/demo-cover.webp', video: '/images/airports-imgs/demo.mp4', poster: '/images/airports-imgs/demo-cover.webp', alt: '后台演示' }`，点击后会在全屏层内联播放。
- **按系统分组**：把 `gallery.layout` 改成 `'platform'`，再给需要归组的截图加 `platform: 'Windows'` / `'macOS'` / `'Linux'` / `'Android'` / `'iOS'`；`autoPlatform: true` 时只展示当前访问设备对应的组，以及「通用」组。
- **优惠码 / 社群**：`promo`、`channel`、`group` 只在官方确实提供时写，没有就删掉整行，不要留空字符串。
- **写完后**：仍然要在 `src/data/airports/index.ts` 里 `import demo from './demo';`，并把 `demo` 插进 `airportList`，文件才会出现在页面里。

## 素材约定

- 图标统一放 `public/images/airports/`，PNG，正方形，最长边 512，主体居中（去白边）。
- 价目表 / 测速截图放 `public/images/airports-imgs/`，宽度 1000px 左右即可。
- 页面里所有路径都写以 `/images/...` 开头的站点相对路径，构建时自动加 `base` 前缀。





