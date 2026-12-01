# nav.ts 配置说明

导航站点写在 `src/data/nav.ts` 的 `navCategories` 数组，类型见 `types.ts` 的 `NavCategory` / `NavItem`。

**原则：不写的字段不显示，不写占位。**

## NavCategory

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | ✅ | 分类锚点，同时用于卡片筛选，如 `official` |
| `title` | ✅ | 分类标题 |
| `items` | ✅ | 站点数组 |
| `subtitle` | 可选 | 分类副标题，不写只剩标题 |

## NavItem

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 站点名 |
| `url` | ✅ | 跳转地址，新窗口打开 |
| `desc` | 可选 | 一句话说明，不写卡片只剩名称 |
| `logo` | 可选 | 图标路径，`public/images/nav/xxx.png` |
| `mark` | 条件必填 | 字母色块兜底，有 `logo` 可省，无 `logo` 建议写 |
| `tags` | 可选 | 标签，参与站内搜索匹配（页面不显示） |

## 示例

```ts
export const navCategories: NavCategory[] = [
  {
    id: 'official',
    title: '官方与文档',
    subtitle: '内核、规则与客户端官方入口',
    items: [
      {
        name: 'Mihomo',
        url: 'https://github.com/MetaCubeX/mihomo',
        desc: 'Clash 内核维护分支',
        logo: '/images/nav/mihomo.png',
      },
      {
        name: 'sing-box',
        url: 'https://sing-box.sagernet.org/',
        desc: '新一代通用代理内核',
        mark: { text: 'sb', from: '#34d399', to: '#059669' },
        tags: ['内核', '文档'],
      },
    ],
  },
  {
    id: 'tools',
    // 不写 subtitle：分类头只剩标题
    title: '工具',
    items: [
      // 只写必填：卡片只显示图标 + 名称，没有说明行
      { name: 'Sub-Store', url: 'https://github.com/sub-store-org/Sub-Store' },
    ],
  },
];
```
