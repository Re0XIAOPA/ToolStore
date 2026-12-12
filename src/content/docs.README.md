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

## 归档

归档文章照旧放 `_archive/`，同时必须在 frontmatter 写 `archivedAt`：

- 两处只满足一半（挪了目录没写日期，或写了日期没挪），构建会直接报错。
- 归档文件也可以按组放：`_archive/airport/xxx.md`，`generateId` 同样会剥掉 `_archive` 和组目录。
- 归档页的「原 X 分组」同样走上面的优先级。

## 文件名

文件名就是 URL（`/docs/<文件名>`），用英文小写 + 连字符，改了文件名等于换链接。