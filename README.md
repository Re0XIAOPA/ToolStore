# ToolStore

机场推荐、代理客户端与网址导航的静态目录站，视觉采用 Apple / App Store 式的克制排版。

## 技术栈

- Astro 5（static 输出，零运行时框架）
- TypeScript（strict）
- 原生 CSS 设计系统（`src/styles/global.css`）
- simple-icons（客户端与平台图标）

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
├─ components/       页头、页脚、图标、机场卡片、工具卡片
├─ data/
│  ├─ airports.ts          barrel：页面统一从这里导入
│  ├─ airports/            一个机场一个文件 + index.ts（airportList 决定顺序）
│  ├─ tools.ts             客户端人工基线（defineTools）
│  ├─ releases.json        GitHub Releases 快照（脚本生成，勿手改）
│  ├─ stores.json          App Store 快照（脚本生成，勿手改）
│  ├─ site.ts              全站默认校对日期
│  ├─ nav.ts               网址导航分类与站点
│  └─ changelog.ts         更新日志
├─ layouts/          BaseLayout（SEO / OG / favicon）
├─ lib/              auto（合并快照）、releases、appstore、price、date、url
├─ pages/            首页、机场、工具、导航、更新日志、404
└─ styles/           global.css
scripts/
├─ sync-releases.mjs Releases + App Store 同步
└─ release-sync.json 上限 / 间隔 / 重试配置
public/
├─ images/airports       机场 logo
├─ images/airports-imgs  套餐截图与测试报告
├─ images/tools          客户端 logo
└─ images/software       导航站图标
```

## 内容维护

三块内容各有完整教学文档，新增/改配置前先读对应那份：

| 模块 | 文档 | 数据入口 |
| --- | --- | --- |
| 机场 | [`src/data/airports.README.md`](src/data/airports.README.md) | `src/data/airports/<slug>.ts` + `airports/index.ts` 的 `airportList` |
| 代理客户端 | [`src/data/tools.README.md`](src/data/tools.README.md) | `src/data/tools.ts`（`defineTools`） |
| 网址导航 | [`src/data/nav.README.md`](src/data/nav.README.md) | `src/data/nav.ts` |
| 更新日志 | [`src/data/changelog.README.md`](src/data/changelog.README.md) | `src/data/changelog.ts` |
| 国旗素材 | [`src/data/flags.README.md`](src/data/flags.README.md) | `src/data/flags.ts` + `public/images/flags/` |

最短路径：

- **机场**：新建 `src/data/airports/<slug>.ts` → 在 `airports/index.ts` 里 import 并插进 `airportList`。`lines` 只写一种主线路（专线 / 中转 / 直连），`nodes[].route` 要和它同档；展示顺序只由 `airportList` 决定。
- **客户端**：在 `src/data/tools.ts` 的 `defineTools([...])` 里追加一条，`repo` 填完整仓库地址，`downloads` 里每个平台写成完整对象（`file: '{file}'`、`url: '{url}'`），iOS 商店版写成 `store: 'us'` + 真实商店地址 + `price: '{price}'`，然后跑 `npm run sync`。**版本号、文件名、链接、价格都由占位符在上游快照里取值，不要写死**，写了就会过期。
- **导航站**：往 `nav.ts` 对应分类的 `items` 里追加一条，`url` 必须 https。

### 版本与下载链接的自动同步

`tools.ts` 只维护文案、图标、仓库/商店地址与平台清单，其余由两份快照在构建时注入：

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

仓库内置 `.github/workflows/deploy.yml`：推送到 `master` 即构建并发布到 GitHub Pages。默认按根路径部署；如果使用 GitHub Pages 项目页，在仓库 Settings → Secrets and variables → Actions → Variables 中添加 `BASE_PATH=/ToolStore`。

另有 `.github/workflows/sync-releases.yml` 每 2 小时轮询一次版本快照。注意 `GITHUB_TOKEN` 的 push 不会再触发 `push` 事件，所以该工作流提交后会显式 `gh workflow run deploy.yml` 叫醒部署；若要避免这一步，可以换成 PAT 推送。

## 说明

本站仅整理公开信息，不提供任何代理或加速服务，不托管安装包；所有下载链接指向官方仓库或应用商店。请遵守所在地法律法规。
