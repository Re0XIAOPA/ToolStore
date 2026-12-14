# 文档目录（src/content/docs）说明

教程类文章都放在 `src/content/docs/`，**按组放进子文件夹**，文件夹名就是组的「代号」。
路由永远是 `/docs/<文件名>`，组目录只用来归类，不进 URL，旧链接不会断。

```
src/content/docs/
├─ guide/        说明
├─ airport/      机场
├─ tools/        工具
├─ ai/           AI
└─ _archive/     已归档，不进列表，只在 /archive 出现
```

## 组是怎么来的

「文件夹 → 中文组名」的对应关系写在 `src/data/docs-groups.ts`：

```ts
export const docGroups: DocGroup[] = [
  { key: 'guide', label: '说明', order: 1 },
  { key: 'airport', label: '机场', order: 2 },
  { key: 'tools', label: '工具', order: 3 },
  { key: 'ai', label: 'AI', order: 4 },
];
```

- 新增一组：往数组里加一条，再建同名文件夹（`key` 用小写英文，文件夹不能是中文）。
- 列表页、右侧目录、上下篇都按 `order` 排，没登记的组排最后。
- 没放进任何组文件夹、也没写 `group` 的文章，落到默认组「说明」。

## group 字段：可不写

frontmatter 里的 `group` 现在是**可选**的，优先级是：

1. 写了 `group` → 以它为准（可以临时把某篇挪到别的组，不用搬文件）
2. 没写 → 看文件所在的组文件夹
3. 都没有 → 「说明」

```md
---
title: Claude 注册、订阅与封号风险说明
description: 一句话摘要
updated: 2026-12-07
order: 1
minutes: 8
# group: 工具   ← 不写就跟着 ai/ 文件夹走；写了就覆盖
---
```

## 反馈区：评论 / 表情怎么关

页面底部的评论区默认是开的（评论 + 表情都有）。个别文章不需要讨论，在 frontmatter 里写 `feedback`：

```yaml
feedback: none            # 评论和表情都关掉，页面底部直接没有这块
feedback: comments-only   # 只留评论
feedback: reactions-only  # 只留表情
feedback: both            # 都留（默认，等于不写）
feedback: false           # 等于 none
```

- 值定义在 `src/data/feedback.ts`，四种形态之外不要自己造。
- 只留表情时，giscus 的评论列表是被自定义主题 `public/giscus/reactions-only.css` 在 iframe 内部藏掉的——跨域改不了 iframe 的 DOM，这是唯一可行做法。
- 表情一样要挂在讨论串上：`scripts/seed-giscus-discussions.mjs` 已经给每个详情页预建了 discussion，所以表情条（「0 个表情」+ 加表情按钮）能直接出来；连 discussion 都没建的页面这里会是空的（新页面记得让部署流程跑一次 seed）。
- `reactions-only` 时标题默认变成「表情反应」，页面传的「使用讨论」这类标题不显示。
- 归档文章不用写 `feedback`：归档页本来就会显示「评论区已关闭」。

典型用法：《文档更新与维护说明》《模型榜的数据来源与读法》这种站务/说明类文章写 `feedback: none`。

## 上一篇 / 下一篇：怎么关

文档详情页底部默认有「上一篇 / 下一篇」（按 `order` 排）。个别文章前后没有承接关系，
不需要让人从这篇再跳走，就在 frontmatter 写一个开关：

```yaml
prevNext: false   # 关掉页尾的上下篇；不写 = true，照常显示
```

- 只影响页尾那对卡片，不影响左侧/顶部的导航，也不影响目录里的排序。
- 归档文章照样显示，要一起关也是写 `false`。
- 字段名统一叫 `prevNext`（公告用的是同一个字段名，默认值相反：公告默认 `false`）。

## 归档

`_archive/` 里放了一个 `.gitkeep` 占位——Git 不跟踪空文件夹，删了它这个目录会在克隆后消失。

归档文章照旧放 `_archive/`，同时必须在 frontmatter 写 `archivedAt`：

- 两处只满足一半（挪了目录没写日期，或写了日期没挪），构建会直接报错。
- 归档文件也可以按组放：`_archive/airport/xxx.md`，`generateId` 同样会剥掉 `_archive` 和组目录。
- 归档页的「原 X 分组」同样走上面的优先级。

## 文件名

文件名就是 URL（`/docs/<文件名>`），用英文小写 + 连字符，改了文件名等于换链接。