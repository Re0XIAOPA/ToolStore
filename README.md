# ToolStore

把出海工具收进一个干净目录：机场套餐、代理客户端、网址导航、AI 模型榜与中文文档，按 Apple / App Store 式的克制排版整理。

线上：<https://toolstd.cn>（旧域名 toolstore.awafuns.cn 已 301 到这里）

![ToolStore 首页](assets/home.webp)

## 站里有什么

| 板块 | 路径 | 内容 |
| --- | --- | --- |
| 机场推荐 | `/airports` | 按专线 / 中转 / 直连 / 特惠年付 / 已跑路分档，含套餐、节点协议、官网入口与停运公告 |
| 软件工具 | `/tools` | 代理客户端，版本号与下载链接从 GitHub Releases / App Store 自动同步 |
| 网址导航 | `/nav` | 按分类整理的常用站点，带标签（免费、必备、教程等） |
| 模型榜 | `/models` | OpenRouter 目录 + LMArena 评分 + Epoch AI 指数，每天同步 |
| 文档 | `/docs` | 客户端配置、机场选购与使用教程 |
| 公告 | `/announcements` | 只在首页顶栏下方挂一条横幅 + 存档：普通公告只显示一行，高级公告可点进详情（导航里没有入口，靠横幅进） |
| 更新日志 | `/changelog` | 每次改动的记录，按日志体例写 |

## 技术栈

- Astro 5（static 输出，零运行时框架）
- TypeScript（strict）
- 原生 CSS 设计系统（`src/styles/`）
- simple-icons（客户端与平台图标）
- Cloudflare Pages / GitHub Pages 双部署，无后端

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + astro build，产物在 dist/
npm run preview  # 预览构建产物
```

## 目录结构

```
src/
├─ components/       页头、页脚、图标、机场卡片、工具卡片、推广位
├─ data/
│  ├─ airports.ts          barrel：页面统一从这里导入
│  ├─ airports/            一个机场一个文件 + index.ts（airportList 决定顺序）
│  ├─ tools.ts             客户端人工基线（defineTools）
│  ├─ releases.json        GitHub Releases 快照（脚本生成，勿手改）
│  ├─ stores.json          App Store 快照（脚本生成，勿手改）
│  ├─ showcase.ts          横幅推广位（三档素材规格见 public/images/showcase/README.md）
│  ├─ site.ts              全站默认校对日期
│  ├─ nav.ts               网址导航分类与站点
│  └─ changelog.ts         更新日志
├─ content/          Markdown 内容：docs（教程）、legal（条款）、announcements（公告）
├─ layouts/          BaseLayout（SEO / OG / favicon）
├─ lib/              auto（合并快照）、releases、appstore、price、date、url
├─ pages/            首页、机场、工具、导航、模型、文档、公告、更新日志、404
└─ styles/           global.css 与各页面样式
scripts/
├─ sync-releases.mjs Releases + App Store 同步
└─ release-sync.json 上限 / 间隔 / 重试配置
public/
├─ images/airports       机场 logo
├─ images/airports-imgs  套餐截图与测试报告
├─ images/tools          客户端 logo
├─ images/software       导航站图标
└─ images/showcase       推广横幅素材
```

## 内容维护

各模块都有完整的教学文档，新增 / 改配置前先读对应那份：

| 模块 | 文档 | 数据入口 |
| --- | --- | --- |
| 机场 | [`src/data/airports.README.md`](src/data/airports.README.md) | `src/data/airports/<slug>.ts` + `airports/index.ts` 的 `airportList` |
| 代理客户端 | [`src/data/tools.README.md`](src/data/tools.README.md) | `src/data/tools.ts`（`defineTools`） |
| 网址导航 | [`src/data/nav.README.md`](src/data/nav.README.md) | `src/data/nav.ts` |
| 资源库 | [`src/data/resources.README.md`](src/data/resources.README.md) | `src/data/resources.ts` |
| 更新日志 | [`src/data/changelog.README.md`](src/data/changelog.README.md) | `src/data/changelog.ts` |
| 国旗素材 | [`src/data/flags.README.md`](src/data/flags.README.md) | `src/data/flags.ts` + `public/images/flags/` |
| 推广横幅 | [`public/images/showcase/README.md`](public/images/showcase/README.md) | `src/data/showcase.ts` |
| 公告 | [`src/content/announcements.README.md`](src/content/announcements.README.md) | `src/content/announcements/*.md` |
| 文档 / 教程 | [`src/content/docs.README.md`](src/content/docs.README.md) | `src/content/docs/*.md` |

最短路径：

- **机场**：新建 `src/data/airports/<slug>.ts` → 在 `airports/index.ts` 里 import 并插进 `airportList`。`lines` 只写一种主线路（专线 / 中转 / 直连），`nodes[].route` 要和它同档；展示顺序只由 `airportList` 决定。
- **客户端**：在 `src/data/tools.ts` 的 `defineTools([...])` 里追加一条，`repo` 填完整仓库地址，`downloads` 里每个平台写成完整对象（`file: '{file}'`、`url: '{url}'`），iOS 商店版写成 `store: 'us'` + 真实商店地址 + `price: '{price}'`，然后跑 `npm run sync`。**版本号、文件名、链接、价格都由占位符在上游快照里取值，不要写死**，写了就会过期。
- **导航站**：往 `nav.ts` 对应分类的 `items` 里追加一条，`url` 必须 https。
- **资源站**：往 `resources.ts` 对应分组的 `sections` 里追加，四个组各成一页，别为一两个站点新开一组。
- **推广位**：按 `public/images/showcase/README.md` 的尺寸表出图（桌面 2304×288、iPad 1440×360、手机 750×250），同名覆盖即可，代码不用改。
- **公告**：往 `src/content/announcements/` 里丢一个 `.md`，普通公告只有正文（横幅一行字），高级公告加 `title` 就能点进详情。横幅只在首页（`BaseLayout` 的 `notice` 开关，只有首页传），别的页面不挂；导航和页脚都不放公告入口，访客靠横幅进。横幅高度只有一个变量 `--notice-h`，别另写 `height`。
- **文档开关**：详情页底部的评论区用 `feedback`（`none` / `comments-only` / `reactions-only` / `both`），「上一篇 / 下一篇」用 `prevNext: false` 关掉。

图标约定：`public/images/**` 里的图会去找同名的 `-sm.webp`（卡片用，192px）和 `-lg.webp`（详情页用，320px）；没有就退回原图，不会产生 404。

### 版本与下载链接的自动同步

`tools.ts` 只维护文案、图标、仓库 / 商店地址与平台清单，其余由两份快照在构建时注入：

- `scripts/sync-releases.mjs`：从 `tools.ts` 抽 `repo` 和所有 `apps.apple.com/…/id…`，串行请求 GitHub `releases/latest`（ETag 条件请求），再批量查 iTunes `lookup` 拿商店版本与美区价格。
- `src/data/releases.json`（GitHub 快照）与 `src/data/stores.json`（App Store 快照）由脚本生成，**不要手改**。
- `src/lib/releases.ts` 负责按平台给产物打分挑主包，`src/lib/appstore.ts` 补商店版本与价格，`src/lib/auto.ts` 的 `defineTool()` 把两者合成页面用的 `Tool`。
- 挑不到产物时该平台整行不渲染，不会留下过期链接。

**轮询策略（固定方案）**：每 2 小时一轮，串行 + ETag + 限流保护，一次性遍历全部仓库，默认上限 50 个。

| 位置 | 作用 |
| --- | --- |
| `.github/workflows/sync-releases.yml` | `cron: 0 */2 * * *` 定时触发，跑完提交 `releases.json` + `stores.json` 并唤醒 Pages 部署 |
| `scripts/release-sync.json` | `limit`（默认 50，`0` = 不限）、`delayMs`（默认 900）、`maxRetries` |
| 环境变量 `REPO_LIMIT` / `SYNC_DELAY_MS` | 覆盖上面的配置，优先级最高 |
| 环境变量 `GITHUB_MIRROR` / `HTTPS_PROXY` / `GITHUB_TOKEN` | 国内本机跑不通 `api.github.com` 时的三种解法 |
| 仓库变量 `REPO_LIMIT` | 不改代码就能调上限，手动触发时也可在输入框里临时指定 |

限流细节：带 `GITHUB_TOKEN` 时配额 5000 次/小时；命中 304 不计配额；`X-RateLimit-Remaining ≤ 1` 时按 `X-RateLimit-Reset` 睡到下一窗口；403/429 按 `Retry-After` 退避重试；配额耗尽需等待超过 5 分钟时默认快速失败（`WAIT_ON_LIMIT=1` 可强制硬等）。

本地验证：

```powershell
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:GITHUB_MIRROR="https://gh-proxy.com/https://api.github.com"
npm run sync
$env:DRY_RUN="1"; npm run sync    # 只看挑了哪些包，不写文件
```

某个工具的包名太乱、关键词匹配不准时，在对应下载对象里加挑包正则：`assetMatch: 'x64-setup\\.exe$'`。

## 部署

默认按根路径构建：

```bash
npm run build
```

部署到 GitHub Pages 项目页（`https://<user>.github.io/ToolStore/`）时，需要指定子路径：

```bash
BASE_PATH=/ToolStore npm run build
```

`astro.config.ts` 会读取 `BASE_PATH` 作为 `base`，站内链接统一通过 `src/lib/url.ts` 的 `withBase()` 拼接。自定义域名部署则保持默认 `/`。

仓库内置三个常驻工作流：

| 工作流 | 触发 | 作用 |
| --- | --- | --- |
| `deploy.yml` | push 到 `master` | 构建并发布到 Cloudflare Pages / GitHub Pages |
| `sync-releases.yml` | 每 2 小时 | 同步 Releases + App Store 快照，提交后显式叫醒部署 |
| `sync-models.yml` | 每天 | 同步模型榜数据 |

一次性改动（本地改一批文件 → 上线）走「临时补丁工作流」：把改动的 `src` 与新增图片打成 tar.gz 传到可直连的地址，再提交一个 `patch-YYYYMMDDx.yml`，工作流里 curl 下来解包、`npm ci`、`BASE_PATH=/ FLAT_URLS=1 npm run build`，然后以 `toolstore-bot` 身份提交，最后把这个工作流文件删掉。

两个坑：`FileBatchUpload` 返回的 `aka.doubaocdn.com/s/xxx` 短链对 `HEAD` 是 404、对 `GET` 是 302，必须 `curl -L` 跟到签名的真实地址才拿得到文件，直接把短链写进工作流经常在前面就挂掉；补丁包里只打 `src` 和本次新增的图片，别把整个 `public` 打进去（20MB 级别的包会拖慢甚至失败）。

注意 `GITHUB_TOKEN` 的 push 不会再触发 `push` 事件，所以同步工作流提交后会显式 `gh workflow run deploy.yml` 叫醒部署；若要避免这一步，可以换成 PAT 推送。

### SEO 产物（robots、sitemap、canonical）

都是构建期自动生成的，不用提交静态文件、也不用为新页面登记：

| 产物 | 来源 | 说明 |
| --- | --- | --- |
| `/sitemap-index.xml` + `/sitemap-0.xml` | `@astrojs/sitemap`（`astro.config.ts`） | 扫 `dist` 全部页面；权重首页 1.0、栏目 0.8、详情 0.6、法务与归档 0.3；404 与 `mock-stats` 排除 |
| `/robots.txt` | `src/pages/robots.txt.ts` | 指向上面的 sitemap 索引，禁止 `/404` 与 `/_astro/` |
| `<link rel=canonical>`、`og:url`、JSON-LD | `src/layouts/BaseLayout.astro` | 站点级 `Organization` + `WebSite` + `WebPage` 一份 @graph；工具详情并 `SoftwareApplication`，教程页并 `Article` |

域名从 `SITE_URL` 读，缺省按 `BASE_PATH` 判断：根路径用 `https://toolstd.cn`，子路径构建用 `https://re0xiaopa.github.io`（否则会拼出主站上不存在的 `/ToolStore/...`）。改域名只改 `astro.config.ts` 里那一处。

分享图是 `public/og.png`（1200×630），要换就用同名覆盖，页面上只引用这一个路径。

## 说明

本站仅整理公开信息，不提供任何代理或加速服务，不托管安装包；所有下载链接指向官方仓库或应用商店。请遵守所在地法律法规。
