# changelog.ts 配置说明

更新日志写在 `src/data/changelog.ts` 的 `changelog` 数组，类型见 `types.ts` 的 `ChangelogEntry`。**数组按日期倒序**，第一条的日期会显示为“最近一次更新”。

## 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `date` | ✅ | `YYYY-MM-DD`，左侧时间轴用 |
| `title` | ✅ | 这一条更新的标题 |
| `items` | 可选 | 变更条目数组，每条一个列表项；不写则只剩标题 |
| `tags` | 可选 | 标签数组，显示为 chip；不写则不显示标签行 |

## 示例

```ts
export const changelog: ChangelogEntry[] = [
  {
    date: '2026-12-01',
    title: '数据可选化与说明文档',
    items: [
      '机场、工具、导航数据改为必填 5 项，其余字段不写即不渲染',
      '为 data 目录补四份 README 配置说明',
      '机场详情页去掉重复展示的协议 chip',
    ],
    tags: ['数据结构', '文档'],
  },
  {
    // 只写标题的最小条目：没有条目列表、没有标签
    date: '2026-11-30',
    title: '新增 kuromis / kitty / iNets 图标',
  },
];
```
