# nav.ts 配置说明

导航站点写在 `src/data/nav.ts` 的 `navCategories` 数组，类型见 `types.ts` 的 `NavCategory` / `NavItem`。

**原则：不写的字段不显示，不写占位。**

当前 10 个分类：`ai`、`coding`、`email`、`monitor`、`dev`、`game`、`acg`、`social`、`hardware`、`streaming`。分类顺序即页面顺序，新增分类插在数组里想要的位置即可。

**这里只收「每天会反复打开」的站点。** 服务器与 VPS、系统镜像、破解资源、虚拟服务（礼品卡 / 接码 / 虚拟卡）这四类东西是「临时来找一次」的目录，已经搬到 `src/data/resources.ts`，页面在 `/resources`，别再往这个文件里加。判断标准很简单：

- 会天天点开（AI 对话、邮箱、GitHub、监控面板）→ `nav.ts`；
- 一年用两回（装系统、买机器、找绿色版、买个接码号）→ `resources.ts`。

## NavCategory

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | ✅ | 分类锚点，同时用于卡片筛选，如 `coding` |
| `title` | ✅ | 分类标题 |
| `items` | ✅ | 站点数组 |
| `subtitle` | 可选 | 分类副标题，不写只剩标题 |
| `subs` | 可选 | 二级细分，`{ id, label }`；写了才会出现子筛选行，条目的 `sub` 必须落在里面（构建期会自检） |

## NavItem

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 站点名 |
| `url` | ✅ | 跳转地址，新窗口打开，统一 `https://` |
| `slug` | ✅ | 图标文件名，图标不用写路径：`public/images/software/nav/<slug>.png` 存在就自动挂上 |
| `sub` | 可选 | 归属的二级细分 id，必须是本分类 `subs` 里有的 |
| `desc` | 可选 | 一句话说明，不写卡片只剩名称 |
| `tags` | 可选 | 角标 id，取 `nav-tags.ts` 里登记的 `free` / `open-source` / `zh` / `login`，卡片上会显示成小 chip |

## 图标尺寸标准（新增站点照着做）

| 文件 | 尺寸 | 格式 | 用途 |
| --- | --- | --- | --- |
| `<slug>.png` | 256×256，正方形，透明底 | PNG | 原图 / 高分屏兜底 |
| `<slug>-sm.webp` | 128×128 | WebP（质量 92） | 导航卡片实际显示的那张，卡片图标 40px 左右，128 够 3x 屏 |

- 两个文件都放 `public/images/software/nav/`，文件名与条目里的 `slug` 完全一致，缺哪个都不影响构建，但会退回下一档。
- 解析顺序是 `png → svg → webp`，两个都没有才用 `autoMark(name)` 的渐变字母块；不想让卡片出现字母块就必须给图。
- 只认这些真实文件，`iconFor()` 用 `fs.existsSync` 在构建期判断，不会出 404。
- 图标风格尽量取官方品牌图标（官网 favicon、brand assets），别自己画近似的；找不到官方的就留着字母块，不要用示意图凑。

### 取图优先级（按这个顺序试）

1. 站点首页 HTML 里的 `<link rel="icon" / "apple-touch-icon">`，按 `sizes` 挑最大的，落到 `/apple-touch-icon.png`、`/favicon.ico` 兜底。
2. 站点被 WAF 拦（403 / 连不上）时走图片代理拿同一张 favicon：`https://wsrv.nl/?url=<域名>/favicon.ico&w=256&output=png`，或 `https://icon.horse/icon/<域名>`。
3. 品牌有现成矢量图时用 Iconify 的 logos / simple-icons 包（`https://cdn.jsdelivr.net/npm/@iconify-json/logos@1/icons.json`，`convert` 栅格化），例如 AWS、Google Cloud、Vultr、DigitalOcean、Rocky Linux。
4. 官网只有这一种形态时就别硬塞：**≤32px 的糊图、长条 wordmark、站点自带的 WordPress「W」占位图、绕一圈像禁止符的图**，一律不用，宁可保留字母块。

判据只有一条：缩到 40px 还能看出是哪个品牌、且不变形。做不到就留字母块，比放错图干净。

## 新增一个导航站（完整流程）

1. **准备图标**：按上面的尺寸标准做 `<slug>.png`（256）与 `<slug>-sm.webp`（128），放进 `public/images/software/nav/`。官方图标优先，找不到就空着用字母块。
2. **选分类**：在已有分类的 `items` 里找位置追加（数组顺序即展示顺序）；同一站点不要在两个分类里重复收录。
3. **写条目**：

```ts
{
  name: '新站点',
  desc: '一句话说明这个站点是干什么的',
  url: 'https://example.com/',   // 必须 https，外链新窗口打开
  slug: 'example',               // 对应 nav/example.png 与 nav/example-sm.webp
  sub: 'windows',                // 本分类 subs 里的 id，分类没细分就省略
  tags: ['free', 'zh'],          // 分别对应 nav-tags.ts 里登记过的角标
}
```

4. **验证**：`npm run build` 后打开 `/nav`，确认分类、子筛选计数、图标、搜索都能命中，宽屏分类药丸两行内放得下。
5. **提交**：`nav.ts` + 两个图标文件一起 commit，推送后自动部署。

**新建分类**：`id` 会同时作为卡片筛选的锚点，必须唯一且是英文短词；`subtitle` 不写就不显示副标题。**删除站点**：从 `items` 里删掉即可，图片可留着复用。

## 常见坑

- `url` 写成 `http://` 会被浏览器判为不安全链接，统一用 `https://`。
- `slug` 重名会导致两个卡片共用一张图，插入前先搜一遍这个 `slug`。
- 分类放不下时，那一行药丸是**单行横向滚动**：鼠标按住能拖、Shift + 滚轮能滑、触屏直接划，两端有渐隐提示。不要改成换行，两行药丸会把工具栏顶高、把分类挤成两层视觉。
- `tags` 只认 `nav-tags.ts` 里登记过的 id；写了未登记的也会显示，但会用默认灰色，等于破例，别这么干。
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
