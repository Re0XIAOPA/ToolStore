# 机场数据配置文档（src/data/airports）

这份文档写给「往站里加一家机场 / 改一家机场」的人。照着读完，你应该能独立完成：建文件 → 写字段 → 接索引 → 本地验收 → 上线。

- 数据位置：一家机场一个文件，正常运营放 `src/data/airports/<slug>.ts`，已跑路放 `src/data/airports/gone/<slug>.ts`
- 类型定义：`src/data/types.ts` 里的 `Airport`
- 汇总入口：`src/data/airports/index.ts`（谁被收录、付费还是免费、排序权重）
- 页面统一从 `src/data/airports.ts`（barrel）导入，**新增机场不用动页面**

**总原则：必填的东西很少，其余字段「不写就不显示」，页面会整块跳过。** 不要写 `''`、`[]`、「暂无数据」「暂未整理」这类占位，它们只会让页面白占一块。

---

## 目录

1. [新增机场的完整流程](#1-新增机场的完整流程)
2. [目录与文件结构](#2-目录与文件结构)
3. [字段总表](#3-字段总表)
4. [逐字段详解](#4-逐字段详解)
5. [优惠码的时间机制](#5-优惠码的时间机制)
6. [排序规则](#6-排序规则)
7. [完整示例（逐行注释）](#7-完整示例逐行注释)
8. [图标与截图素材](#8-图标与截图素材)
9. [常见坑清单](#9-常见坑清单)

---

## 1. 新增机场的完整流程

1. **收集信息**：官网 / 带邀请码的注册链接、套餐（流量、价格、周期、速率、设备数）、节点与协议、官方 Telegram 频道与群组、优惠码（含起止时间）、是否支持退款。
2. **确定主线类**：先判断这家机场属于哪一档，`lines` **只写一种**（专线 > 中转 > 直连）：
   - `dedicated` 专线：IEPL / IPLC / BGP 专线传输
   - `relay` 中转：国内中转落地境外
   - `direct` 直连：三网直连 / CN2GIA / 9929 / CMIN2 / 海外直连
   - 官方没写清楚传输类型就别猜，`lines` 整个字段不写，这些机场会收进列表的「未分类」筛选项，不会被藏起来
   - 免费机场写 `lines: []`，不显示线路标签
3. **节点与文案对齐**：`nodes[].route` 必须和主线路同档，别出现「专线机场 + 中转节点」这种自相矛盾；`tags` 里不要再写「中转 / 专线 / 一线机场」这类和 `lines` 重复的词。
4. **准备素材**：图标放 `public/images/airports/<slug>.png`（正方形，最长边 512，透明底优先）；套餐截图 / 测速报告放 `public/images/airports-imgs/`，文件名带 slug 便于对照。做法见[第 8 节](#8-图标与截图素材)。
5. **新建文件**：`src/data/airports/<slug>.ts`，结构照抄[示例](#7-完整示例逐行注释)：
   ```ts
   import type { Airport } from '../types';

   const example: Airport = { /* ...字段... */ };

   export default example;
   ```
6. **接入索引**：在 `src/data/airports/index.ts` 顶部 `import example from './example';`，再把 `example` 插进 `airportList` 数组（**数组位置不影响展示顺序**，要置顶写 `rank`）。
7. **本地验收**：
   ```powershell
   npm run check     # 期望 0 error
   npm run dev       # 打开 /airports/example 与 /airports
   ```
   逐项确认：标题与副标题、线路标签、国旗与节点数量、套餐表格、截图折叠区、优惠码卡片、卡片标签。
8. **机场停运（跑路）**：不要删文件。把 `src/data/airports/<slug>.ts` 移到 `src/data/airports/gone/`（import 路径改成 `../../types`），补一句 `goneNote`，再在 `gone/index.ts` 里 import 并加进数组。图标、套餐截图尽量保留，详情页只停外链、不删历史。<br>机场恢复运营：把文件移回 `airports/`，主索引 `airportList` 里 import，删掉 `goneNote`。
9. **彻底不要的重复条目**（不是跑路，只是重复收录 / 错数据）：才走删除流程：删 `<slug>.ts` → 删 `index.ts` 里的 import 与数组行 → 删 `public/images/airports/<slug>.png`（截图同理）。少删一步，构建会报「找不到模块」。

---

## 2. 目录与文件结构

```
src/
├─ data/
│  ├─ airports/
│  │  ├─ index.ts          # 汇总 + 排序 + 分类（paid/free/线路/特惠）
│  │  ├─ <slug>.ts         # 一家机场一个文件 ← 正常运营的都放这里
│  │  ├─ gone/             # 「已跑路」归档：文件放进来就自动标停运
│  │  │  ├─ index.ts       # 归档数组，主索引从这里读
│  │  │  └─ <slug>.ts      # 停运机场，保留历史数据 + goneNote
│  │  └─ ...               # 现有条目，命名与 slug 一致
│  ├─ airports.ts          # barrel：export * from './airports/index'
│  ├─ types.ts             # Airport / AirportNode / AirportPlan / Promo 等类型
│  ├─ flags.ts             # 合法国旗代码清单（271 个）
│  └─ site.ts              # SITE_UPDATED：全站默认校对日期
├─ lib/
│  ├─ sort.ts              # rank + A-Z（英文优先、中文拼音）排序
│  ├─ flag.ts              # 地区代码 → 国旗资源路径
│  └─ url.ts               # withBase()，给 GitHub Pages 子目录部署加前缀
├─ components/
│  ├─ AirportCard.astro    # 列表页卡片
│  └─ AppIcon.astro        # 图标（有 logo 走图片，没 logo 走字母渐变块）
└─ pages/airports/
   ├─ index.astro          # /airports：付费机场列表 + 线路筛选 + 搜索
   ├─ free.astro           # /airports/free：免费机场
   └─ [slug].astro         # /airports/<slug>：详情页
public/images/
├─ airports/<slug>.png     # 机场图标
└─ airports-imgs/          # 套餐价目表、测速报告、官网/后台截图
```

`index.ts` 对外导出这些东西，页面只认它们：

| 导出 | 含义 |
| --- | --- |
| `paidAirports` | 付费机场（已排序，带默认值） |
| `freeAirports` | 免费机场（已排序，带默认值） |
| `airports` | 付费 + 免费 |
| `getAirport(slug)` | 按 slug 查一台，详情页用 |
| `dealAirports()` | `deal: true` 的付费机场 |
| `airportsByLine(line)` | 某条主线路下的付费机场 |
| `lineLabels` / `lineOrder` | 线路中文名与筛选顺序（专线 → 中转 → 直连） |
| `SITE_UPDATED` | 全站默认校对日期 |

---

## 3. 字段总表

`✅` = 必须写；`—` = 不写就不显示，写空值等于没写。

| 字段 | 类型 | 必填 | 默认 / 不写时 | 影响位置 |
| --- | --- | --- | --- | --- |
| `slug` | string | ✅ | — | URL：`/airports/<slug>`，全局唯一 |
| `name` | string | ✅ | — | 卡片标题、详情页 H1、排序依据 |
| `tagline` | string | — | 不显示 | 卡片副标题、详情页副标题 |
| `description` | string[] | — | 不显示 | 卡片摘要（取第 1 段）+ 详情页「机场说明」 |
| `logo` | string | — | 退回 `mark` 字母块 | 卡片 / 详情页图标 |
| `mark` | Mark | 条件必填 | 有 `logo` 可不写；都没写时按名字哈希取渐变 | 字母渐变块 |
| `category` | `'paid' \| 'free'` | — | 按在 `paid`/`free` 数组里自动补 | 归类到 `/airports` 或 `/airports/free` |
| `lines` | LineType[] | — | `[]`，只显示「付费机场」 | 卡片蓝色线路标签、详情页 kicker、筛选 |
| `featured` | boolean | — | `false` | 卡片「站长推荐」角标（不影响排序） |
| `rank` | number | — | 无限大（走 A-Z） | 列表排序权重 |
| `deal` | boolean | — | `false` | 「特惠年付」标签与筛选 |
| `dealNote` | string | — | 不显示 | 特惠年付依据（仅数据/搜索用，卡片不单独显示） |
| `status` | `'active' \| 'gone'` | — | 不写 = 正常营业 | 兼容字段：旧数据写 `gone` 仍归「已跑路」；新数据直接放 `airports/gone/`，不用写 |
| `goneNote` | string | 条件必填 | — | `airports/gone/` 里的机场必填，卡片与详情页横幅都会显示 |
| `tags` | string[] | — | 不显示 | 卡片与详情页的灰色 chip |
| `site` | string | 建议写 | 不显示「官方网站」 | 详情页「前往官网」按钮（外链） |
| `promo` | Promo | — | 不显示 | 详情页优惠码清单 + 卡片「优惠码」标签 |
| `promos` | Promo[] | — | 不显示 | 同上，可多条 |
| `channel` | string | — | 不显示 | 详情页「官方频道」按钮、基本信息「官方社群」 |
| `group` | string | — | 不显示 | 详情页「交流群组」按钮、基本信息「官方社群」 |
| `nodes` | AirportNode[] | — | 不显示「节点与线路」，卡片不计「N 个地区」 | 节点表格、基本信息「节点地区」 |
| `protocols` | string[] | — | 不显示 | 基本信息「支持协议」、卡片搜索 |
| `plans` | AirportPlan[] | — | 不显示「套餐信息」，卡片不计「套餐 N 档」 | 套餐表格 / 移动端套餐卡片 |
| `planShots` | Shot[] | — | 不显示「套餐截图」 | 套餐截图折叠面板（**依赖 `plans` 存在**），默认收起，图进入视口自动懒加载 |
| `reports` | Shot[] | — | 不显示「测试报告」 | 测试报告折叠面板，默认收起，图进入视口自动懒加载 |
| `gallery` | Gallery | — | 不显示「页面截图」 | 官网 / 后台预览行 |
| `updated` | string | 建议写 | `SITE_UPDATED`（`src/data/site.ts`） | 详情页「最近校对」 |
| `feedback` | `'both' \| 'comments-only' \| 'reactions-only' \| 'none'` | — | `both`（评论 + 表情都开） | 详情页底部反馈区；形态定义见 `src/data/feedback.ts` |

> 代码层面 `slug`、`name` 是唯一两个硬必填；`category`、`updated`、`lines` 由 `withDefaults()` 补齐。实际写作时把 `site` 和 `updated` 也一起写上，页面才完整。

---

## 4. 逐字段详解

### 4.1 `slug` / `name` / `tagline` / `description`

```ts
slug: 'example-cloud',                     // 只能小写字母、数字、连字符；一旦上线不要改，URL 会变
name: '示例机场（ExampleCloud）',           // 中文名，括号补英文名；排序也用它
tagline: '一句话写清线路与定位，12–20 字即可', // 示例：别写营销口号
description: [
  '第一段：背景、线路类型、带宽、是否送 EMBY、结算方式。',  // 卡片摘要只取这一段，写完整句子
  '第二段：套餐结构、设备上限、退款 / 使用限制。',          // 详情页整段渲染，可写 2–4 段
],
```

- `slug` 与文件名保持一致，全局唯一；`ExampleCloud`、`example_cloud` 都不合法。
- 卡片摘要取 `description[0]`，所以第一段要能单独成立（别用「如下」「另外」开头）。
- 名称里带符号（`「」`、`🔥`）不影响排序，`sort.ts` 的 `cleanName()` 会先剥掉开头的符号。

### 4.2 `logo` 与 `mark`

```ts
logo: '/images/airports/example-cloud.png',  // 有官方图标就写，路径以 /images/ 开头
mark: { text: '例', from: '#64748b', to: '#334155' }, // 没有 logo 才需要，否则可不写
```

- 有 `logo` 时图标**不加边框、不加底板**（`AppIcon` 的 `bare` 模式，`object-fit: contain` + 继承圆角）。
- 透明底 PNG 效果最好；白底图会显示成一个白色圆角方块（项目里已有白底图，属于可接受范围）。
- 没 `logo` 时用 `mark`：`text` 建议 1–2 字，`from`/`to` 是渐变起止色，白字要能读清（挑深色）。
- 两个都不写时，`index.ts` 的 `autoMark()` 会按名称哈希从 56 组深色调里取一组，不会崩，但配色不可控。

### 4.3 `category` 与 `lines`

```ts
category: 'paid',       // 放 paid 数组时可省略
lines: ['dedicated'],   // 只选一种；免费机场写 []
```

| `lines` | 中文标签 | 判定依据 |
| --- | --- | --- |
| `dedicated` | 专线机场 | IEPL / IPLC / BGP 专线传输 |
| `relay` | 中转机场 | 国内中转落地境外 |
| `direct` | 直连机场 | 三网直连 / CN2GIA / 9929 / CMIN2 / 海外直连 |

- 优先级固定「专线 > 中转 > 直连」，写两种会取第一个，不如只写一种。
- 查不到传输类型的先不写 `lines`：这些机场只在「全部」和「未分类」里出现，等确认后再补，避免错标误导。
- 卡片最多显示 2 个线路标签（`lines.slice(0, 2)`），详情页 kicker 是「付费机场 · 专线机场」。
- 免费机场：`category: 'free'` + `lines: []`，只出现在 `/airports/free`。

### 4.4 `featured` 与 `rank`

```ts
featured: true,  // 卡片右上「站长推荐」角标，不改变顺序
rank: 1,         // 手写序号：谁是 1 谁在前；不写就按更新时间倒序
```

- `featured` 只影响角标；**排序先看 `rank`，没写的按 `updated` 倒序**，见[第 6 节](#6-排序规则)。
- 分组永远优先：常规 → 热门 → 普通 → 已跑路，`rank` 只在组内生效。
- 当前前七：`naixi 1` → `dingji 2` → `hongxing 3` → `zaoan 4` → `tag 5` → `kitty 6` → `apex 7`，与首页「本期值得看」顺序一致；`kuromis 8`、`ronancat 9`、`getcloud 15` 依次跟在普通组前面。

### 4.5 `deal` 与 `dealNote`（特惠年付）

```ts
deal: true,                            // 进入列表「特惠年付」筛选，卡片加琥珀色标签
dealNote: '年付 ¥48 · 512G（折合 ¥4/月）', // 判定依据，一句话，用于自查和搜索关键词
```

- **人工判定，不做自动识别**：满足「年付折合月价明显划算」才开，宁缺勿滥。
- `dealNote` 写法：`年付 ¥<总价> · <流量>（折合 ¥<月价>/月）`，不要写「超值」「性价比之王」这类形容词。
- 卡片只显示「特惠年付」标签，`dealNote` 不单独显示，但会进入搜索文本（搜「512G」能搜到）。

### 4.6 `tags` / `site` / `channel` / `group`

```ts
tags: ['IEPL', 'EMBY 影库', '流媒体'],                        // 3–4 个短词即可，别和 lines 重复
site: 'https://candytally.cyou/web/#/login?code=JDepRAbM',    // 带邀请码的注册链接，原样贴
channel: 'https://t.me/Candytally',                           // 官方频道（频道/群组一样时只写一个）
group: 'https://t.me/liangxinyun_chat',                       // 官方交流群组
```

- `site` 是外链，详情页渲染成「前往官网 ↗」按钮；`channel` / `group` 渲染成「官方频道」「交流群组」两个按钮，两边相等时只显示一个。
- 基本信息里的「官方社群」行只要有 `channel` 或 `group` 就会出现，所以没有官方社群就两个都别写。

### 4.7 `promo` / `promos`（优惠码）

```ts
// 单个（都是示例值，别照抄进真实数据）
promo: { code: 'EXAMPLE10', name: '9 折优惠码', note: '首单有效', end: '2026-12-31' },

// 多个（和 promo 可以同时写，页面会合并成一条一行）
promos: [
  { name: '全场 8.8 折', code: 'EXAMPLE88', note: '全场套餐通用', start: '2026-11-04', end: '2026-12-10 23:59' },
  { name: '续费 9 折', code: 'RENEW9', note: '续费可用', start: '2026-12-20', end: '2027-01-31' },
  { name: '长期 9 折', code: 'EXAMPLE9', note: '长期有效，不限期', end: 'forever' }, // 无限期
  { name: '旧字段示例', code: 'EXAMPLEOLD', note: 'until 与 end 等价', until: '2026-12-31' },
],
```

| 子字段 | 必填 | 说明 |
| --- | --- | --- |
| `code` | ✅ | 优惠码原文，允许中文（如「示例全场通用码」），照官方复制 |
| `name` | — | 卡片标签优先用它（如「全场 8.8 折」）；不写则详情页只显示 `code`，卡片兜底「优惠码」 |
| `note` | — | 使用条件，如「全场通用 · 每账号限 3 次」 |
| `start` | — | 生效时间，`2026-12-01` 或 `2026-12-01 08:00`；不写 = 立即生效 |
| `end` | — | 失效时间，`2026-12-31` 或 `2026-12-31 23:59`；只写日期按当天 23:59:59 失效。**写 `'forever'` = 无限期**，页面显示「无限期」且永不过期；旧数据里的 `'9999-12-31'` 仍兼容 |
| `until` | — | 旧字段，效果与 `end` 完全相同（`end` 优先）。例如 `until: '2026-12-31'` 等同于 `end: '2026-12-31'`；新数据请统一写 `end`，不要两个都写 |

- **没有官方码就不要写这个字段**，不要为了「看起来有活动」编一个；上面的码、日期、名称都只是格式示例。
- 三种「不过期」的区别：
  - **完全不写 `end` / `until`**：永久有效，但页面**不显示**任何有效期字样（适合官方确实长期有效、又不想标「无限期」的码）；
  - **`end: 'forever'`**：永久有效，且页面明确显示「无限期有效」（推荐写法，比 `9999-12-31` 语义清楚）；
  - **`until`**：旧字段，只是「到期时间」的别名，效果和 `end` 完全一样，`end` 优先；新数据不要再用，也不要用 `until: 'forever'` 这种混搭。
- 不要再用 `9999-12-31` 假装无限期：虽然代码兼容，但数据里看不出是「真到期」还是「永不到期」，统一写 `forever`。
- 卡片上的紫色标签：单条显示 `name`，多条显示「优惠码 N」，没 `name` 显示「优惠码」。
- 时间判定见[第 5 节](#5-优惠码的时间机制)。

### 4.8 `nodes`（节点与线路）

```ts
nodes: [
  // 同地区 + 同线路 + 同倍率 + 同协议 才合并成一行，靠 count 表示条数
  { code: 'HK', region: '香港', count: 31, route: '优选', multiplier: '1.75x', protocol: 'AnyTLS' },
  { code: 'JP', region: '日本-东京', count: 10, route: '精品', multiplier: '2.5x' },
  { code: 'US', region: '美国-洛杉矶', count: 10, route: '经济', multiplier: '1x' },
  { region: '全球聚合', count: 5, route: 'IEPL 专线' },   // 没有单一国旗的聚合节点：不写 code
],
```

| 子字段 | 必填 | 说明 |
| --- | --- | --- |
| `region` | ✅ | 地区名称，这一行的主信息；城市可写「日本-东京」「菲律宾-马尼拉」 |
| `code` | — | ISO 3166-1 alpha-2（`HK`/`jp`/`Us` 都认）。必须在 `public/images/flags/` 有同名 SVG，否则不显示国旗（不会破图） |
| `count` | — | 这一行代表多少条节点，表格显示「香港 × 31」；不写按 1 条（不显示 ×N） |
| `route` | — | 接入方式 / 线路档位，如 `IEPL 专线`、`中转`、`直连`、`优选`；不写显示 `—` |
| `protocol` | — | 该线路协议；**任意一行写了，表格自动多出「协议」列**，其余行显示 `—` |
| `multiplier` | — | 倍率字符串 `1x` / `1.5x` / `1.75x` / `2.5x` / `1x — 3x`；不写按 `1x` 显示 |

- 「不同线路 / 协议 / 倍率要分开写行」：香港 IEPL 1x 和香港中转 2x 是两行，各自带 `count`。
- 官方没给倍率时别猜，写 `multiplier: '—'` 让表格显示未知，比默认 1x 更诚实。
- 详情页表头提示会统计成「8 个地区 · 共 96 条」，所以 `count` 要填对。
- 常用国旗代码：`CN` 中国、`HK` 香港、`TW` 台湾、`MO` 澳门、`JP` 日本、`KR` 韩国、`SG` 新加坡、`US` 美国、`GB` 英国、`DE` 德国、`NL` 荷兰、`CA` 加拿大、`AU` 澳大利亚、`MY` 马来西亚、`TH` 泰国、`VN` 越南、`TR` 土耳其、`RU` 俄罗斯、`IN` 印度。全部 271 个代码见 [flags.README.md](./flags.README.md)。

### 4.9 `protocols`（支持协议）

```ts
protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2', 'AnyTLS'],
```

只是「这家支持哪些协议」的清单，出现在基本信息「支持协议」里，**不要再单独写一行 chip**；节点表格的协议列由 `nodes[].protocol` 驱动。

### 4.10 `plans`（套餐）

```ts
plans: [
  {
    name: '高级 · 600G',                       // 套餐名，必填
    traffic: '600 GB / 月',                    // 流量口径与官方一致：/月、/31 天、一次性
    price: '月付 ¥78.80 · 年付 ¥798.80',        // 多个周期就一次列完，用 · 分隔
    billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
    speed: '800 Mbps',                         // 速率，官方写 1000 Mbps 就写 1000 Mbps
    devices: '5 台',                           // 设备数，不限就写「不限制」
    recommended: true,                         // 加「推荐」角标，一家里最多标 1–2 档
  },
],
```

| 子字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 套餐名 |
| `traffic` | — | 流量，如 `200 GB / 月`、`800 GiB / 期`、`3000 GB（用完为止）` |
| `price` | — | 参考价；不写则移动端卡片显示「价格以官网为准」 |
| `billing` | — | 周期数组，取值只能是：`月付 / 季付 / 半年付 / 年付 / 两年付 / 三年付 / 一次性 / 按量` |
| `speed` | — | 速率，如 `1000 Mbps`、`不限速` |
| `devices` | — | 设备数，如 `5 台`、`100 台`、`独享 IP` |
| `recommended` | — | `true` 加「推荐」角标 |

- 桌面端是表格（套餐 / 流量 / 购买方式 / 网络速率 / 支持设备），移动端自动换成卡片。
- 表格里 `price` 显示在套餐名下方（小字），所以价格可以写长一点，别指望表格列给它空间。
- `billing` 写错值 TypeScript 会报错，这是故意的：周期只有这 8 个。

### 4.11 截图：`planShots` / `reports` / `gallery`

```ts
planShots: [
  { src: '/images/airports-imgs/cokecloud-plan.png', alt: '套餐价目表' },
],

reports: [
  { src: '/images/airports-imgs/example-report.png', alt: '晚高峰测速' },
],

gallery: {                // 官网 / 后台预览，一行横滑
  layout: 'row',          // row = 不分系统一行；platform = 按系统分组
  shots: [
    { src: '/images/airports-imgs/fscloud-1.png', alt: '官网首页' },
    { src: '/images/airports-imgs/fscloud-2.png', alt: '套餐页', video: '/images/airports-imgs/demo.mp4', poster: '/images/airports-imgs/fscloud-2.png' },
  ],
},
```

- **坑**：`planShots` 渲染在「套餐信息」区块内部，`plans` 为空时套餐截图也不会显示（即使写了 `planShots`）。
- `reports` 独立成块，没有数据就整个字段删掉，别写 `[]`。
- 图注自动生成：套餐图显示「机场名套餐图」、测速图显示「机场名测速图」；多张时末尾加（1）（2）序号，单张不编号。
- `gallery` 的详细字段（视频、按系统分组、`autoPlatform`）见 [gallery.README.md](./gallery.README.md)。

### 4.12 `updated`

```ts
updated: '2026-12-01',              // 最近校对日期；不写就用 src/data/site.ts 的 SITE_UPDATED
updated: '2026-12-01 12:00:06',     // 需要精确排序时写到秒，页面仍然只显示日期
```

表示「最近校对」，也是列表默认顺序的依据：**没写 `rank` 的机场按这个时间倒序排**。可以写到时分秒，比较时用完整时间戳，页面（卡片、详情页、时间线）只取日期部分，秒不会露出来。

改了价格、节点、优惠码就顺手更新这个时间；同一天改了好几家，想让某家排前面，把时间写晚一点即可。

### 4.13 已跑路：`airports/gone/` 目录

**推荐做法：文件放进 `src/data/airports/gone/`，不要只改一个 `status` 字段。**

- 目录即状态：文件在 `gone/` 里就代表停止运营，主索引会自动补 `status: 'gone'`，文件里**不用重复写**。
- 主索引的正常列表根本不 import `gone/`，所以跑路机场不会出现在「全部」、专线 / 中转 / 直连 / 特惠 / 未分类。
- 归档时 `goneNote` **必须写**：写「2026-12-04 检查时发现已停止运营，官网与订阅失效」，也就是**检查发现的日期 + 现象**，不要倒推一个「几月开始停止运营」的月份。
- 跑路机场的详情页照样生成（方便存档与搜索），表现是：红色警告横幅 + 官网 / 频道 / 群组 / 访问官网按钮全部变「已停用」，优惠码区隐藏；标签、机场说明、基本信息、快速信息、节点与线路（含地区）、套餐信息、测速截图都会打上删除线（截图转灰度并压一条深灰线）。
- `description`、`plans`、`site` 等历史信息原样保留，别删，删除线只是展示层效果。
- 恢复运营：把文件移回 `airports/`，在主索引 `airportList` 里 import，删掉 `goneNote` 即可；文件不在 `gone/` 里就不会再算跑路。

```ts
// src/data/airports/gone/example.ts
import type { Airport } from '../../types';

const example: Airport = {
  slug: 'example',
  name: '示例机场',
  category: 'paid',              // 照旧写 paid / free
  // ...原有字段全部保留...
  goneNote: '2026-12-04 检查时发现已停止运营，官网与订阅同时失联，站长退群。',
  updated: '2025-11-14',         // 保留最后一次校对日期，不要改成跑路日期
};

export default example;
```

旧数据如果还留在主目录、只写了 `status: 'gone'` 也仍然兼容，但新归档一律走 `gone/` 目录，避免「忘了写 status 就一直显示正常」。

### 4.14 列表筛选状态：`?line=` 与 `?from=`

机场列表（`/airports`）的筛选状态会同步到地址栏，进入详情再返回时仍停在原来的分类。

- 列表页写 `?line=all|dedicated|relay|direct|deal|unknown|gone`，切换筛选时用 `history.replaceState` 更新，不新增历史记录。
- 卡片链接自动补 `?from=<line>`（`all` 不带），详情页的「返回机场推荐 / 返回已跑路 / 同类机场」都按这个值回跳，因此从「特惠年付」进入就回「特惠年付」。
- 已跑路固定回 `/airports?line=gone`，不会再因为 `category: 'free'` 跳到 `/airports/free`。
- 浏览器后退不清筛选：历史记录里保留了带 `?line=` 的列表地址。

---

## 5. 优惠码的时间机制

判定是**纯静态 + 访问者本地时间**，构建时不算时间，页面打开后由脚本比对当前时间；页面停留超过一分钟会重新判定。所以过期后不用重新构建，刷新页面就生效。

| 写法 | 含义 |
| --- | --- |
| 只写 `end` | 从现在起算，到 `end` 失效 |
| 只写 `start` | 到 `start` 才生效，之后长期有效 |
| 两个都写 | `start` ~ `end` 之间有效 |
| 日期不带时间 | `start` 按当天 00:00，`end` 按当天 23:59:59 |
| 什么都不写 | 永久有效（不推荐，除非官方确实长期有效） |
| `end: 'forever'` | 无限期：同样永不过期，但页面会明确显示「无限期」（旧写法 `9999-12-31` 仍兼容） |
| 日期写错（如 `2026-11-31`） | 自动夹到当月最后一天，避免解析失败后永远不失效 |

两处表现：

1. **详情页**（右上角「最近校对」下方）：过期整条（名称、优惠码、说明）加删除线并标「已过期」，还没到开始时间标「未开始」。
2. **列表卡片**（紫色标签）：**所有优惠码都过期后整块隐藏**，卡片上不再出现「优惠码」标签；只要还有一条没到期就不隐藏（多条时标签显示「优惠码 N」）。

实现位置：卡片标签的数据属性在 `src/components/AirportCard.astro`（`data-promo-chip` + `data-promos`），时间判定脚本在 `src/layouts/BaseLayout.astro` 的 `syncPromoChips()`，详情页那套在 `src/pages/airports/[slug].astro`。

---

## 6. 排序规则

列表页有两套视图，共用同一套分组：**常规 → 热门 → 普通 → 已跑路**，`rank` 不会把一个普通机场顶到常规前面。

1. **「最新更新」（默认）**：组内先比 `rank`（写了 1、2、3 就按数字），没写的按 `updated` 倒序（可精确到秒），最后用名称兜底。
2. **「名称 A-Z」**：组内先比 `rank`，同样没有 `rank` 的按 `name`：
   - 先分桶：**英文/数字整体排在中文前面**，不看首字母；
   - 桶内英文按小写字符串比较（数字在字母前），中文按不带声调的全拼比较；
   - 全拼相同时退回原字符比较，保证结果稳定可复现。

关键词搜索时改用相关度排序（名称 / 别名 / 标签优先，说明与套餐命中靠后），清空关键词就回到当前视图顺序。

实测举例（当前顺序）：`CokeCloud` → `FSCloud` → … → `Mitce` → `NovoNET` → `Phantom`（英文桶），然后 `吹雪云 chui` → `慈善 ci` → `顶级 ding` → `狗狗 gou` → `红杏 hong` → `快雷 kuai` → `老狗 lao` → `良心 liang` → `赔钱 pei` → `糖果 tang` → `乌龟 wu` → `一元 yiyuan` → `游隼 you` → `云安 yun` → `早安 zao`。

> 不要用 `localeCompare('zh-CN')` 替代：`'开开心心'.localeCompare('kuabi','zh-CN')` 返回 `-1`（中文在前），与「英文优先」的预期相反，且 Node 与浏览器结果并不一致。

`featured` 只是角标，`airportList` 的数组位置只在「收谁、付费还是免费」上有意义；`updated` 在没写 `rank` 时决定组内顺序。

---

## 7. 完整示例（逐行注释）

下面每段都只写对象本体，落成文件时套上：

```ts
import type { Airport } from '../types';

const <slug>: Airport = { /* 下面这些 */ };

export default <slug>;
```

### 7.1 最小可用（只有必填）

```ts
{
  slug: 'minimal',                          // 必填：URL 片段
  name: '极简机场',                          // 必填：标题
  category: 'paid',                         // 可不写（放 paid 数组时自动补）
  site: 'https://example.com/register?code=xxxx', // 建议写，否则没「前往官网」
  updated: '2026-12-01',                    // 建议写，否则用全站默认日期
}
```

渲染结果：卡片只有图标（名称首字灰块）+ 名称；详情页只有 kicker、H1、官网按钮和「快速信息」里的校对日期一行。**信息不全的机场宁可这样写，也不要堆占位文案。**

### 7.2 低价大流量 + 特惠年付（无图标、无节点）

```ts
{
  slug: 'cheap-cloud',
  name: '便宜云',
  tagline: '¥2 起 / 100G，全节点 1.0 倍率',
  description: [
    '主打低价大流量：所有节点统一 1.0 倍率、无高倍线路，带宽 1–10 Gbps，流媒体全面解锁。',
    '套餐从 100G 到 100000G 按档选购，月付最低 ¥2，另有一次性流量包永久有效。',
  ],
  mark: { text: '便', from: '#11998e', to: '#38ef7d' }, // 没 logo 才需要
  category: 'paid',
  deal: true,                                            // 进「特惠年付」筛选
  dealNote: '年付 ¥72 · 1000G（折合 ¥6/月）',             // 判定依据
  tags: ['低价', '大流量'],                                // 不要写「专线/中转」这类与 lines 重复的词
  site: 'https://example.com/#/register?code=xxx',
  group: 'https://t.me/example_chat',
  plans: [
    {
      name: '100G',
      traffic: '100 GB / 月',
      price: '月付 ¥2 · 季付 ¥6 · 半年付 ¥12 · 年付 ¥24 · 两年付 ¥48 · 三年付 ¥72',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '1 Gbps',
      devices: '8 台',
    },
    {
      name: '1000G（王牌套餐）',
      traffic: '1000 GB / 月',
      price: '月付 ¥6 · 年付 ¥72',
      billing: ['月付', '年付'],
      speed: '3 Gbps',
      devices: '20 台',
      recommended: true,                                 // 一家里标 1–2 档就够
    },
  ],
  updated: '2026-12-01',
}
```

### 7.3 专线 + 优惠码 + 套餐截图

```ts
{
  slug: 'example-dedicated',
  name: '示例专线',
  tagline: '极速定制 IEPL 专线，送 EMBY 影库',
  description: [
    '走极速定制 IEPL 专线，个人套餐带宽 500–1000 Mbps，全套餐解锁流媒体并赠送 EMBY 影视库，连续包月。',
    '个人档 200G / 600G / 1200G，另有两档企业套餐；仅限个人使用，暂不支持退款。',
  ],
  logo: '/images/airports/example-dedicated.png',   // 有官方图标
  category: 'paid',
  lines: ['dedicated'],                              // 只写一种：专线
  tags: ['IEPL', 'EMBY 影库'],                        // 不重复写「专线」
  site: 'https://example.com/web/#/login?code=xxx',
  promo: {                                            // 单个优惠码
    name: '全场 8.8 折',
    code: '示例全新升级2027',
    note: '全场套餐通用，每账号最多 3 次',
    start: '2026-11-04',
    end: '2026-12-10 23:59',
  },
  channel: 'https://t.me/example_channel',
  plans: [
    {
      name: '冲浪 · 200G',
      traffic: '200 GB / 月',
      price: '月付 ¥28.80 · 年付 ¥288.80',
      billing: ['月付', '季付', '半年付', '年付', '两年付', '三年付'],
      speed: '500 Mbps',
      devices: '5 台',
    },
  ],
  planShots: [
    { src: '/images/airports-imgs/example-dedicated-plan.png', alt: '套餐价目表' },
  ],
  updated: '2026-12-01',
}
```

### 7.4 按量计费 + 节点 + 独享套餐（品类完全不同的一家）

```ts
{
  slug: 'example-payg',
  name: '示例按量',
  tagline: '按份买流量，30 天 / 90 天 / 永久',
  description: [
    '按「份」卖流量，每份独立生效、不按月重置；节点分经济、优选、精品三档，同一份流量按倍率折算。',
    '另有独享线路与 AI 专用独享，独享线路不共享 IP，更适合账号隔离。',
  ],
  logo: '/images/airports/example-payg.png',
  category: 'paid',
  // 官方没写清传输类型 → lines 整个不写，页面只显示「付费机场」
  tags: ['按量计费', '独享 IP'],
  site: 'https://example.com/register?ref=XXXX',
  nodes: [
    { code: 'HK', region: '香港', count: 31, route: '优选', multiplier: '1.75x' }, // 同档同倍率合并
    { code: 'JP', region: '日本-东京', count: 10, route: '精品', multiplier: '2.5x' },
    { code: 'US', region: '美国-洛杉矶', count: 10, route: '经济', multiplier: '1x' },
    { code: 'SG', region: '新加坡', count: 5, route: '无优化', multiplier: '—' },  // 官方没给倍率就写 —
  ],
  plans: [
    {
      name: '30 天 · 250 GiB',
      traffic: '250 GiB（经济节点，优选折算 142.85 GiB，精品 100 GiB）',
      price: '¥44 / 30 天',
      billing: ['月付'],                                // 30 天一份 ≈ 月付
      recommended: true,
    },
    {
      name: '永久 · 250 GiB',
      traffic: '250 GiB（用完为止）',
      price: '¥47.50',
      billing: ['一次性'],                              // 永久有效 ≈ 一次性
    },
    {
      name: '独享 · 香港 CN2GIA 800 GiB',
      traffic: '800 GiB / 期 · 800 GiB / 月（90 天）',
      price: '¥199 / 30 天 · ¥499 / 90 天',
      billing: ['月付', '季付'],
      speed: '200 Mbps 独享',
      devices: '独享 IP',
    },
  ],
  updated: '2026-12-01',
}
```

### 7.5 多优惠码（一家里有多个码）

```ts
{
  slug: 'example-multi-promo',
  name: '示例多码',
  category: 'paid',
  site: 'https://example.com/',
  promos: [
    { name: '全场 8.8 折', code: 'FULL88', note: '全场通用', end: '2026-12-10 23:59' },   // 已过期后卡片标签自动消失
    { name: '续费 9 折', code: 'RENEW9', note: '续费可用', start: '2026-12-20', end: '2027-01-31' }, // 未到开始时间，详情页标「未开始」
    { code: 'SILENT', note: '没写名称，详情页只显示码本身' },                                // 没时间 = 永久有效
  ],
  updated: '2026-12-01',
}
```

三条码都在有效期内时，卡片标签显示「优惠码 3」；只剩一条有效时显示那条的 `name`；全部过期后标签整个隐藏，详情页三条都划掉标「已过期」。

### 7.6 免费机场

```ts
{
  slug: 'example-free',
  name: '示例免费',
  tagline: '每天签到领流量',
  category: 'free',        // 归类到 /airports/free
  lines: [],               // 免费机场不显示线路标签
  site: 'https://example.com/register?code=xxx',
  channel: 'https://t.me/example_free',
  description: [
    '免费节点，适合临时应急与轻量使用；不保证稳定性与安全性，不要用于重要账号。',
  ],
  updated: '2026-12-01',
}
```

### 7.7 全字段案例（每个字段出现一次）

复制这段改成自己的内容，字段顺序与 `types.ts` 一致，方便逐项对照。

```ts
import type { Airport } from '../types';

const demo: Airport = {
  slug: 'demo',                                  // 必填：URL 片段，全局唯一
  name: '示例机场',                                // 必填：中文名
  tagline: '一句话写清线路与定位',                    // 可选：卡片与详情页副标题
  description: [                                  // 可选：第 1 段进卡片摘要
    '第一段：背景、线路类型、成立时间、稳定性。',
    '第二段：适合谁、有什么限制、和同类相比的区别。',
  ],

  logo: '/images/airports/example-cloud.png',             // 可选：官方图标
  mark: { text: '示', from: '#4b6cb7', to: '#182848' }, // 条件必填：没 logo 时用

  category: 'paid',                               // 可选：paid / free
  lines: ['dedicated'],                           // 可选：dedicated / relay / direct，只选一种
  featured: true,                                 // 可选：站长推荐角标
  rank: 1,                                        // 可选：常用权重，越小越靠前
  deal: true,                                     // 可选：进「特惠年付」
  dealNote: '年付 ¥15.6/月 · 200 GB',              // 可选：特惠依据
  // status: 'gone',                              // 兼容旧数据；新归档直接放 airports/gone/ 目录，不用写
  // goneNote: '2026-12-04 检查时发现已停止运营，官网与订阅同时失联，站长退群。',  // 放 gone/ 目录时必填
  tags: ['IEPL', '流媒体', 'ChatGPT'],             // 可选：chip，别和 lines 重复

  site: 'https://example.com/register?code=DEMO', // 建议：官网 / 邀请链接
  promo: { code: 'DEMO20', note: '首单 8 折', until: '2026-12-31' }, // 可选：单个优惠码（until = end）
  promos: [                                       // 可选：多个优惠码
    { name: '8 折优惠码', code: 'EXAMPLE88', note: '全场通用', end: '2026-12-15' },
    { name: '9 折优惠码', code: 'EXAMPLE9', note: '续费可用', start: '2026-12-20', end: '2027-01-31' },
  ],
  channel: 'https://t.me/example_channel',        // 可选：官方频道
  group: 'https://t.me/example_group',            // 可选：官方群组

  nodes: [                                        // 可选：节点与线路
    { code: 'HK', region: '香港', count: 23, route: 'IEPL 专线', multiplier: '1x', protocol: 'Hysteria2' },
    { code: 'JP', region: '日本', count: 10, route: 'IEPL 专线', multiplier: '1x', protocol: 'VLESS · XTLS-RPRX-VISION' },
    { code: 'US', region: '美国', count: 24, route: 'IEPL 专线', multiplier: '1.5x', protocol: 'Hysteria2' },
    { region: '全球聚合', count: 5, route: 'IEPL 专线', multiplier: '1x' }, // 没有单一国旗，不写 code
  ],

  protocols: ['Shadowsocks', 'VMess', 'Trojan', 'Hysteria2'], // 可选：支持协议

  plans: [                                        // 可选：套餐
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
      recommended: true,                           // 加「推荐」角标
    },
  ],

  planShots: [                                    // 可选：价目表长截图（依赖 plans 存在）
    { src: '/images/airports-imgs/example-plans.webp', alt: '套餐价目表（示例图）' },
  ],

  reports: [                                      // 可选：测速 / 测试报告
    { src: '/images/airports-imgs/example-report.png', alt: '晚高峰测速（示例图）' },
  ],

  gallery: {                                      // 可选：官网 / 后台截图
    layout: 'row',                                // row = 一行；platform = 按系统分组
    shots: [
      { src: '/images/airports-imgs/fscloud-1.png', alt: '官网首页' },
      { src: '/images/airports-imgs/fscloud-2.png', alt: '套餐页' },
      { src: '/images/airports-imgs/fscloud-3.png', alt: '用户后台' },
    ],
  },

  updated: '2026-12-01',                          // 建议：最近校对日期
};

export default demo;
```

---

## 8. 图标与截图素材

### 8.1 约定

| 类型 | 目录 | 格式 | 尺寸 | 说明 |
| --- | --- | --- | --- | --- |
| 机场图标 | `public/images/airports/` | PNG（透明底优先） | 512×512 | 正方形、主体居中、去掉文字只留图形 |
| 价目表 | `public/images/airports-imgs/` | PNG / WEBP | 宽约 1000px | 文件名带 slug，如 `example-plans.webp` |
| 测速报告 | `public/images/airports-imgs/` | PNG | 宽约 1000px | 如 `example-report.png` |
| 官网 / 后台截图 | `public/images/airports-imgs/` | PNG | 宽约 1000px | 视频用 mp4 + 封面图 |

路径统一写站点相对路径 `/images/...`，构建时 `withBase()` 会自动加部署前缀，不要手写 `https://` 或子目录。

### 8.2 抓官方图标

1. 打开官网，看 `<head>` 里的 `rel="icon"`、`apple-touch-icon`，或页头 logo（多数是 `logo_light.png`、`logo.png`、`brand/xxx.png`）。
2. 拿到的是整张 wordmark（文字 + 图形）时，裁出图形部分：按 alpha 通道或「非白像素」投影找边界，把图形裁成正方形再加白边（透明底图加透明边）。
3. 页面打不开（403 / Cloudflare 拦截）时，用品牌站、App 图标或官方宣传图代替；**不要用 stock 素材或自己画的图标冒充官方**。

一个最小可用的归一化脚本（放在项目根目录跑，用完删掉）：

```js
// node icon.mjs  ——  裁切 + 居中 + 输出 512×512 PNG
import sharp from 'sharp';

const [, , input, output, left, top, width, height, bg] = process.argv;
const crop = { left: +left, top: +top, width: +width, height: +height };
const inner = await sharp(input)
  .extract(crop)
  .resize(452, 452, { fit: 'inside', kernel: 'lanczos3' })
  .sharpen({ sigma: 0.6, m1: 0.8, m2: 0.4 })
  .toBuffer();
const meta = await sharp(inner).metadata();
const background = bg === 'white'
  ? { r: 255, g: 255, b: 255, alpha: 1 }   // 白底图补白，别让边缘发灰
  : { r: 0, g: 0, b: 0, alpha: 0 };        // 透明底图保持透明
await sharp({ create: { width: 512, height: 512, channels: 4, background } })
  .composite([{
    input: inner,
    left: Math.round((512 - meta.width) / 2),
    top: Math.round((512 - meta.height) / 2),
  }])
  .png({ compressionLevel: 9, palette: true, quality: 92 })
  .toFile(output);
```

`palette: true` 能把 512×512 的 PNG 压到 20–70 KB（项目现有图标基本都在这个区间），渐变图会有轻微色带，肉眼在 64px 卡片上看不出来。

### 8.3 截图怎么截

- 价目表：官网套餐页整块截，宽度 1000px 左右，别拼接。
- 测速报告：只放一张最有代表性的（晚高峰 8K 播放 / 单线程测速），多图会把折叠区拉很长。
- 官网 / 后台：`gallery` 一行 3 张最舒服，4 张以上会被横向滑动藏起来。

---

## 9. 常见坑清单

1. **`updated` 不参与排序**，只是「最近校对」。排序 = `rank` + A-Z；不要再加 `sort` / `order` 字段。
2. **不要写空占位**：`description: []`、`tags: []`、`reports: []`、「暂无数据」都会让页面白占一块，直接不写这个字段。
3. **`planShots` 依赖 `plans`**：没有套餐就没有「套餐信息」区块，套餐截图也跟着不显示。
4. **截图与报告收在折叠面板里**，默认收起、可手动点开展开；图片进入视口附近自动懒加载；没有数据时对应区块根本不出现。
5. **节点 `count` 是条数**，不是地区数；不写按 1 条，页面显示「香港」而不是「香港 × 1」。
6. **国旗由 `code` 驱动**，写错或不在 `public/images/flags/` 里就不显示（不会破图），也不会影响文字。
7. **同地区不同线路 / 倍率 / 协议必须拆行**，否则表格会被一个 `count` 混掉。
8. **免费机场 `category: 'free'` 且 `lines: []`**，否则会混进付费列表。
9. **`lines` 只写一种**，写两种会取第一个；`tags` 里别重复「中转 / 专线」。
10. **优惠码没有就不要写**，`promo`、`channel`、`group` 同理，空字符串 `''` 也会被当成有值处理（按钮会出现但点开是空白）。
11. **`site` 用带邀请码的完整链接**，不要写裸域名；改了链接记得一起改 `updated`。
12. **删机场要三处一起删**（文件 / `index.ts` 的 import / `airportList` 那一行），否则构建直接报错。
13. **`slug` 上线后不要改**：URL、外链、搜索收录都绑在它上面。
14. **改了结构就改文档**：新增字段或改了显示逻辑，回来更新这份 README 和 `types.ts` 注释，别让下一个人猜。

---

相关文档：[gallery.README.md](./gallery.README.md)（页面截图区块）、[flags.README.md](./flags.README.md)（国旗代码全表）、[tools.README.md](./tools.README.md)（软件工具数据）、[nav.README.md](./nav.README.md)（网址导航）、[changelog.README.md](./changelog.README.md)（更新日志）。

