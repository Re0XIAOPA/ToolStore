# resources.ts 配置说明

`/resources` 与其子页的数据源。跟 `nav.ts` 分开，原因只有一个：**访问节奏不同。**

- `nav.ts`：每天要反复打开的站点，所以用分类药丸 + 卡片网格 + 搜索，鼓励横向逛；
- `resources.ts`：一年用两回的东西（买机器、装系统、找绿色版、买卡接码），所以一组一页、行式清单，鼓励纵向找。

两个入口在顶栏收在同一个一级项「资源库」下拉里：网址导航 + 五组资源（VPS、镜像、破解、虚拟服务、浏览器扩展）。

**别把这里的条目往 `nav.ts` 挪，也别把 `nav.ts` 的日常站点往这里塞。** 判断标准：天天点开 → 导航；临时找一次 → 资源。

## 页面结构

- `/resources`：总览，每组一行（kicker + 标题 + 一句说明 + 站点数 + 分块名），点进去是各自的页面；不做清单，不放条目。
- `/resources/<id>`：一组一页，`[id].astro` 按 `resourceGroups` 生成，新增组不用再建页面。
  - 顶部 `page-head`（eyebrow 用 `kicker`，h1 用 `title`，副标题用 `subtitle`）；
  - 可选提示条 `note`；
  - 若干 `res-block`：小标题（就是 `section.label`）+ 两列行式清单；
  - 可选脚注 `footnote`；
  - 页尾「其他资源」自动列出剩下的组，不用手写。
- 移动端：两列收成一列，行高略降。

## ResourceGroup

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | ✅ | 锚点，索引条用它跳转，英文短词，全局唯一 |
| `title` | ✅ | 组标题，页面 h2 |
| `kicker` | ✅ | 标题上方的英文小字，全大写呈现，如 `Hosting` |
| `subtitle` | ✅ | 一句说明，写清楚这组收什么、怎么挑 |
| `sections` | ✅ | 组内分块，至少一块 |
| `note` | 可选 | 顶部提示条，`{ tone: 'info' \| 'warn', text }`；讲用法用 info，讲风险用 warn |
| `footnote` | 可选 | 清单底部的脚注，一般放免责声明 |

## ResourceSection / ResourceItem

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `section.id` | ✅ | 分块锚点，组内唯一（`windows` / `sms` 这种） |
| `section.label` | ✅ | 分块小标题，就是原来的子类，如「海外云」「接码平台」 |
| `item.name` | ✅ | 站点名 |
| `item.url` | ✅ | 跳转地址，新窗口打开，统一 `https://` |
| `item.slug` | ✅ | 图标文件名，规则同导航页 |
| `item.desc` | ✅ | 一句话用途，行式清单里名称下方那行小字 |
| `item.tags` | 可选 | 角标 id，取 `tags.ts` 里登记的 `free` / `open-source` / `zh` / `login` |
| `item.stores` | 可选 | 浏览器扩展的三家商店详情页直链，`{ chrome, edge, firefox }`，能填几条填几条。`[id].astro` 的脚本按 UA 选一条：Edge → 微软加载项、Chrome → 应用商店、Firefox → AMO；当前浏览器那条没填就落回 `url`。 |
| `item.url` | 必填 | 官方站点。对扩展来说它同时是兜底地址，**不要写商店搜索页**——搜索页让用户多一次点击，还可能被商店的推荐位带偏 |

## 图标

不另建目录：直接复用 `public/images/software/nav/<slug>.png|svg|webp`，同一张图不在仓库里存两份。尺寸与取图标准见 `nav.README.md` 的「图标尺寸标准 / 取图优先级」一节，两处共用一套规矩：

- `<slug>.png` 256×256 透明底 + `<slug>-sm.webp` 128（质量 92）；
- 解析顺序 `png → svg → webp`，都没有才回落到 `autoMark(name)` 的渐变字母块；
- 只认官方品牌图；≤32px 糊图、长条 wordmark、主题默认占位图、像禁止符的图不用，宁可留字母块。

## 新增一个资源站

1. 想清楚归哪一组：`vps` / `iso` / `crack` / `virtual`。这四组是「性质」，不是「品类」，别为单个站点新开一组。
2. 在对应 `sections` 里找到合适的块追加；块里确实都不合适再新开一个 `section`。
3. 写条目：

```ts
{
  name: '某云',
  desc: '一句话说清它的定位，别写营销词',
  url: 'https://example.com/',
  slug: 'example',
  tags: ['free'],   // 可选
}
```

4. 准备图标（256 PNG + 128 WebP）放进 `public/images/software/nav/`。
5. `npm run build`，打开 `/resources/<该组 id>` 看清单两列对齐、`/resources` 总览里的数量对得上。
6. 提交：`resources.ts` + 图标一起 commit。新增/调整分组的结构变化，记得在 `changelog.ts` 补一条。

## 常见坑

- `crack`（破解资源）只有一块 `sites`，故意不再往下分「软件 / 系统 / 游戏」——破解就是破解，混进正版免费软件会把这一组的语义冲散。
- `virtual` 分三块：`key`（密钥与礼品卡）、`sms`（接码平台）、`card`（虚拟卡）。接码单独成块，是因为它的风险和用途都跟礼品卡不是一回事。
- 提示条不要写成大段警告，一两句讲清「这里有什么风险、你该做什么」就够，长了没人看。
- 组标题里的英文 kicker 是全站统一的 eyebrow 风格，别改成中文。
- 这里不做筛选、不做搜索：一组最多二十来个条目，两列清单扫一遍就到了，加筛选只会让页面更像导航页。
- 新增一组要同时改三处：`resources.ts` 加组、`SiteHeader.astro` 下拉加一条、`/resources` 总览自动出现（数据驱动，不用改页面）。
