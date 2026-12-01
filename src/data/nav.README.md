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
| `logo` | 可选 | 图标路径，`public/images/software/nav/xxx.png`，也可复用 `public/images/software/` 下的图标 |
| `mark` | 条件必填 | 字母色块兜底，有 `logo` 可省，无 `logo` 建议写 |
| `tags` | 可选 | 标签，参与站内搜索匹配（页面不显示） |

## 新增一个导航站（完整流程）

1. **准备图标**：正方形 PNG 放 `public/images/software/nav/`（也可复用 `public/images/software/` 下的现有图标），最长边 512，文件名英文；没有图就用 `mark` 色块。
2. **选分类**：找到已有分类的 `items` 数组，把新条目追加到你想展示的位置（顺序即页面顺序）。没有合适的分类就新建一个分类对象，放到 `navCategories` 里想要的位置。

```ts
{
  name: '新站点',
  url: 'https://example.com/',          // 必须 https，外链新窗口打开
  desc: '一句话说明这个站点是干什么的',
  logo: '/images/software/nav/example.png',
  tags: ['订阅', '工具'],                 // 只参与站内搜索，不显示在卡片上
}
```

3. **验证**：`npm run dev` 打开 `/nav`（或首页导航区块），确认分类、排序、图标、搜索关键词都能命中。
4. **提交**：`nav.ts` + 图片一起 commit，推送后自动部署。

**新建分类**：`id` 会同时作为卡片筛选的锚点，必须唯一且是英文短词；`subtitle` 不写就不显示副标题。**删除站点**：从 `items` 里删掉即可，图片可留着复用。

## 常见坑

- `url` 写成 `http://` 会被浏览器判为不安全链接，统一用 `https://`。
- `tags` 是给搜索用的关键词，不要当作展示标注（页面不渲染）。
- 同一分类里条目顺序等于展示顺序，往前提就要挪位置，不会按字母自动排。

## 示例

```ts
import type { NavCategory } from './types';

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
        logo: '/images/software/nav/mihomo.png',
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

## 示例：全字段案例（分类 + 条目）

下面两个分类把 `NavCategory` 与 `NavItem` 的所有字段都覆盖：第一个分类写全 `id` / `title` / `subtitle` / `items`，每个条目写全 `name` / `url` / `desc` / `logo` / `mark` / `tags`；第二个分类只写必填，演示省略可选字段。

```ts
import type { NavCategory } from './types';

export const navCategories: NavCategory[] = [
  {
    id: 'demo',
    title: '示例分类',
    subtitle: '分类副标题，不写就只剩标题',
    items: [
      {
        name: 'ChatGPT',
        desc: 'OpenAI 对话助手',
        url: 'https://chatgpt.com/',
        logo: '/images/software/ChatGPT.png',
        mark: { text: 'G', from: '#10a37f', to: '#1f8f72' },
        tags: ['对话', 'AI', '订阅'],
      },
      {
        name: 'Cloudflare Status',
        desc: 'Cloudflare 服务状态',
        url: 'https://www.cloudflarestatus.com/',
        logo: '/images/software/nav/Cloudflare.png',
        mark: { text: 'CF', from: '#f6821f', to: '#fdb813' },
        tags: ['状态页', '网络监控'],
      },
    ],
  },
  {
    id: 'demo-min',
    title: '只写必填',
    items: [
      { name: 'Sub-Store', url: 'https://github.com/sub-store-org/Sub-Store' },
    ],
  },
];
```

- `logo` 与 `mark` 可同时写；有 `logo` 时页面用真图标，`mark` 只作为无图标时的兜底。
- `tags` 只参与站内搜索，不会渲染成卡片上的 chip。
- 第二个分类的条目没有 `desc` / `logo` / `mark` / `tags`，卡片只显示名称，属于合法的最小写法。
