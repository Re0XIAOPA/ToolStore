# 公告（src/content/announcements）说明

公告是**给访客看的正式通知**：域名迁移、站点改版、资源库调整这一类「需要提前知会一声」的事。
它和「更新日志」的分工是——更新日志是给常客看的改动流水（每次提交都能写一条），
公告是挂到横幅上、访客一进站就会看到的那几句话，写完还要能存档。

一个公告 = 一个 Markdown 文件，放在 `src/content/announcements/`。

```
src/content/announcements/
├─ 2026-12-domain.md            普通公告 → 横幅一行字，没有详情页
├─ 2026-12-resources-ext.md     高级公告 → 横幅可点，有 /announcements/2026-12-resources-ext
└─ _archive/                    已归档：不进横幅，沉到 /announcements 底部和 /archive
   └─ 2026-11-old.md
```

文件名就是路由（`/announcements/<文件名>`），英文小写 + 连字符，年份月份放前面便于排序。
`_archive` 不进 URL，所以归档后链接还是同一条。

## 两档公告：普通 / 高级

只有两个差别：**有没有标题**、**能不能点进详情页**。用 `level` 一个字段区分，不靠文件夹。

| | 普通公告 `level: simple` | 高级公告 `level: advanced` |
| --- | --- | --- |
| 横幅上显示 | 正文一行（自动省略过长部分） | 标题 + 一句摘要 + 「详情」 |
| 能不能点进去 | 不能，纯展示 | 能，`/announcements/<文件名>` |
| `title` | **不许写**，写了构建直接报错 | **必须写**，不写构建报错 |
| 正文写多少 | 一句话，≤ 60 字，单段 | 随便写，可用 `##` 小标题、列表、链接 |
| 典型用途 | 换域名、临时维护、一句提醒 | 改版说明、新板块上线、需要解释来龙去脉的事 |

为什么普通公告不生成详情页：它本来就只是一行字，硬给它一个页面，等于让人点进来看一句话，
而且列表里会出现一堆「点进去发现没内容」的条目。要解释，就升级成高级公告。

## frontmatter 全字段

```yaml
---
level: advanced          # simple | advanced，不写 = simple
date: 2026-12-14         # 发布日，必填，列表按它倒序
updated: 2026-12-15      # 可选：正文改过就改它，横幅会重新露出（关闭状态按 id@updated 记）
title: 资源库新增「浏览器扩展」   # 高级公告必填，普通公告不许写
description: 一句话摘要          # 可选，高级公告用在列表和横幅上
expires: 2027-06-30      # 可选：到期日（含当天），过了就不再上横幅
pinned: true             # 可选：多条同时在线时优先占横幅，默认 false
link: https://toolstd.cn # 可选：横幅右侧多一个站外按钮，显示域名
archivedAt: 2027-01-10   # 归档日：写了就是已归档
archiveNote: 内容已并入《XXX》  # 归档原因，一句话
---
```

日期写 `2026-12-14` 这种纯日期就行。YAML 会把它解析成 Date 对象，schema 里已经统一归一成
`YYYY-MM-DD` 字符串，所以不用加引号，也不用担心时区。

## 横幅怎么选（只会挂一条）

`src/lib/announcements.ts` 里的规则，按顺序：

1. 先筛「现行」：没写 `archivedAt`、也没过 `expires`；
2. 有 `pinned: true` 的，取它；
3. 没有置顶的，取 `date` 最新的；同一天按 `updated` 再排一次。

**不要指望横幅堆叠**。堆两条就会把首屏内容顶下去，而且手机上每多一条就多占两行。
其余公告在 `/announcements` 里看，横幅只负责「最要紧的那一条」。

「今天」是**构建那天**（静态站没有服务端）。所以 `expires` 不是到点自动消失，
而是下次构建才消失；本站每次上线都会重建，日常够用，但别拿它当精确到分钟的定时器。

关闭状态存在访客浏览器的 `localStorage`，key 是 `ts-notice-<文件名>@<updated 或 date>`：

- 访客点 × 关掉，之后不再出现；
- 你改了正文并把 `updated` 往前推一天，key 变了 → 重新露出。**这条是最容易踩的**：
  改完公告忘了改 `updated`，老访客还是看不到。

## 归档

两处必须同时满足，缺一半构建会直接报错（和文档的归档规则一致）：

1. 文件挪进 `src/content/announcements/_archive/`；
2. frontmatter 写 `archivedAt`。

归档之后：

- 横幅不再挂它（`isLive` 直接排除）；
- `/announcements` 里沉到「已归档」一组，灰底、带「已归档」徽章，不可点；
- `/archive` 多出一组「公告」，同样按归档时间倒序；
- **高级公告的详情页还在**，链接不会断，页头挂归档横幅、评论区关闭；
  普通公告没有详情页，`/archive` 里指向 `/announcements#<文件名>` 那条锚点。

短期公告其实不用手动归档，写 `expires` 到期自然下架；归档是给「要留个说法」的公告用的
（比如「旧域名已停用」这种，几年后还有人会搜到）。

## 写的时候注意

- **普通公告只写一段**。横幅是 `display: flex` 的一行，多段落会把条子撑高、压掉首屏；
  超过 60 字在窄屏会折成三行，比不挂还难看。
- **别在公告正文里用 `#` 一级标题**。页面已经有一个 `h1`（标题），正文从 `##` 开始。
- **链接写成站内相对路径**（`/resources/ext`）或完整 `https://`。站内相对路径会自动补上部署
  前缀，GitHub Pages 镜像上也不会断。
- **公告不是教程**。要讲「怎么装、怎么配」这种需要图和步骤的，写进 `/docs`，
  公告里只放一句结论 + 一个指向教程的链接。
- **改完记得看两处**：`/announcements`（列表、徽章、日期）和任意一页的横幅。
  横幅有 `expires`/`pinned`/关闭记忆三套逻辑，只在列表页看是看不出来的。
- **一条公告只讲一件事**。换域名和上新板块混在一条里，横幅只能塞下前半句。

## 相关文件

| 文件 | 作用 |
| --- | --- |
| `src/content.config.ts` | 集合定义：字段、`simple/advanced` 与 `title` 的互斥校验 |
| `src/lib/announcements.ts` | 现行判定、排序、横幅挑选、归档一致性检查 |
| `src/components/AnnouncementBar.astro` | 顶栏下面那条横幅 + 关闭记忆 |
| `src/pages/announcements/index.astro` | 公告存档页（现行 / 已归档两组） |
| `src/pages/announcements/[slug].astro` | 高级公告详情页（普通公告不生成） |
| `src/styles/pages/announcements.css` | 横幅、列表卡片、归档卡的样式 |
| `src/pages/archive.astro` | 全站归档，含「公告」一组 |
