# airports.ts 配置说明

机场数据全部写在 `src/data/airports.ts` 的 `airports` 数组里，类型定义见 `types.ts` 的 `Airport`。

**总原则：必填只有 5 项，其余字段不写就不显示。**不要写 `''`、`[]` 或“暂无数据”“暂未整理”之类的占位文案——页面会整块跳过。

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
| `lines` | 可选 | 线路类型，可多选：`'premium'` 一线 / `'dedicated'` 专线 / `'direct'` 直连 / `'relay'` 中转。不写则只显示“付费机场/免费机场” |
| `featured` | 可选 | `true` = 站长推荐，卡片加推荐角标 |
| `tags` | 可选 | 标签数组，显示为 chip。与 `featured` 互相独立，推荐不依赖 tags |
| `promo` | 可选 | 官方优惠码，见下文。**没有官方码就不要写这个字段** |
| `channel` | 可选 | 官方 Telegram 频道链接 |
| `group` | 可选 | 官方群组链接 |
| `nodes` | 可选 | 节点列表，不写则不显示“节点与线路”区块及“节点”信息 |
| `protocols` | 可选 | 协议数组（Shadowsocks / VMess / Trojan / Hysteria2 / VLESS / TUIC 等）。页面只在“基本信息”与“快速信息”里各显示一次，**不要额外再写 chip 行** |
| `plans` | 可选 | 套餐数组，不写则不显示“套餐信息”区块 |
| `planShots` | 可选 | 套餐价目表截图，`{ src, alt? }` |
| `reports` | 可选 | 测速 / 测试报告截图，`{ src, alt? }`，不写则不显示“测试报告”区块 |

## 子字段

`nodes[]`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `region` | ✅ | 地区，如 `香港`、`日本`、`美国`，是这一行的主信息 |
| `route` | 可选 | 接入方式，如 `IEPL 专线`、`中转`、`直连`。不写显示 `—` |
| `multiplier` | 可选 | 倍率，如 `'1x'`、`'1.5x'`。不写按 `1x` |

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

`promo`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `code` | ✅ | 优惠码本身，如 `NAIXI10` |
| `note` | 可选 | 优惠说明，如 `首单 9 折` |
| `until` | 可选 | 有效期，`2026-12-31` 或 `长期有效` |

优惠码落在两处：详情页 hero 按钮下方的虚线卡片（带复制按钮），以及右侧“快速信息”的一行。

## 示例 1：信息很全的机场

```ts
{
  slug: 'naixi',
  name: '奶昔机场',
  tagline: '全线中转的高端机场',
  description: [
    '佩奇家主站机场，一家全线中转线路的高端机场，成立已有三年多。机场主比较佛系，机场是公司副业，因此整体风格偏稳健，长期在线。',
    '线路以中转为主，另有专线接入，晚高峰表现稳定。套餐按流量分档，支持 2 台设备起，适合日常流媒体与办公使用。如需更激进的线路，可关注他们家的副机场 AmyTelecom。',
  ],
  logo: '/images/airports/naixi.png',
  mark: { text: '奶', from: '#f8a5c2', to: '#e0567e' },
  category: 'paid',
  lines: ['dedicated', 'relay'],
  featured: true,
  tags: ['高端机场', '一线机场', '稳定', '高速', '中转', '专线'],
  site: 'https://naiixi.com/signupbyemail.aspx?MemberCode=xxxx',
  promo: { code: 'NAIXI10', note: '首单 9 折', until: '2026-12-31' },
  nodes: [
    { region: '香港', route: 'IEPL 专线', multiplier: '1x' },
    { region: '日本', route: '中转', multiplier: '1x' },
    { region: '美国', route: '中转', multiplier: '1.5x' },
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
}
```

上面的 `reports: []` 其实可以直接删掉，效果一样（不显示）。同理 `planShots` 若没有图就省掉。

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
    { region: '新加坡' },                       // 不写 route 显示 —
    { region: '美国', route: '中转', multiplier: '1.5x' },
  ],
  plans: [
    { name: '基础版', price: '¥ 20 / 月' },     // 流量/速率/设备不写就不显示
    { name: '进阶版', traffic: '300 GB', billing: ['月付', '年付'] },
  ],
  updated: '2026-12-01',
}
```

## 素材约定

- 图标统一放 `public/images/airports/`，PNG，正方形 256×256，主体居中（去白边）。
- 价目表 / 测速截图放 `public/images/airports-imgs/`，宽度 1000px 左右即可。
- 页面里所有路径都写以 `/images/...` 开头的站点相对路径，构建时自动加 `base` 前缀。
