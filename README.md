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
│  ├─ airports.ts    付费机场 + 免费机场
│  ├─ tools.ts       代理客户端与各平台安装包（人工基线）
│  ├─ releases.json  轮询快照（脚本生成，勿手改）
│  ├─ nav.ts         网址导航分类与站点
│  └─ changelog.ts   更新日志
├─ layouts/          BaseLayout（SEO / OG / favicon）
├─ lib/              路径、日期与 releases 合并逻辑
├─ pages/            首页、机场、工具、导航、更新日志、404
└─ styles/           global.css
scripts/
├─ sync-releases.mjs GitHub Releases 轮询
└─ release-sync.json 上限 / 间隔 / 重试配置
public/
├─ images/airports       机场 logo
├─ images/airports-imgs  套餐截图与测试报告
├─ images/tools          客户端 logo
└─ images/software       导航站图标
```

## 内容维护

### 机场

编辑 `src/data/airports.ts`。一个机场包含：

- `slug` / `name`（必填，其余大多可省）
- `tagline` / `description`
- `lines`：`dedicated`（专线）、`relay`（中转）、`direct`（直连），只写一种主线路；不写则不显示线路标签
- `nodes`：地区、条数、接入方式、倍率（`code` 写国家代码才会显示国旗）
- `protocols`
- `site` / `channel` / `group`
- `plans`：名称、流量、购买方式（可多选月付 / 季付 / 半年付 / 年付 / 两年付 / 一次性 / 按量）、速率、设备、参考价格
- `planShots` / `reports`：套餐截图与测试报告路径
- `deal` / `dealNote`：优惠年付开关与一句依据，**人工判定**（性价比 + 年付），不做自动识别

可省字段会自动补齐：`category` 按所在数组补 `paid` / `free`，`updated` 缺省用 `SITE_UPDATED`，有 logo 时 `mark` 不必写、没有 logo 时按名字散列自动配渐变色，`lines` 缺省为空。也就是说新增机场最少只写 `slug` + `name` + `site` + `nodes` + `plans` 就能上线。

套餐在桌面端显示为表格，移动端自动切换为卡片列表；截图放在可折叠区。图片放入 `public/images/airports-imgs/`，路径写 `/images/airports-imgs/xxx.png`，渲染时会自动加部署前缀。

### 代理客户端

编辑 `src/data/tools.ts`。`downloads` 中每一项包含：

```ts
{ platform: 'Windows', format: 'EXE', file: 'Clash.Verge_2.5.10_x64-setup.exe', url: '...' }
```

详情页按平台与格式逐行列出文件名和下载入口，平台图标由 `OsIcon.astro` 渲染。页面加载后会识别访问者的操作系统，把顶部“直接下载”按钮直接指向对应平台的第一个安装包，并高亮当前系统的下载行；没有匹配包时回退到“查看全部安装包”。

商店条目额外带 `price` 与 `store`：`price` 写 `US$2.99` 或 `免费` / `免费 + 内购`，`store: 'us'` 表示美区。展示时会去掉 `US` 前缀只留 `$2.99`，并统一由 `src/lib/price.ts` 汇总成「价格 / 地区」两栏——卡片上只给付费条目一个价格角标，详情页「项目信息」里价格与地区各占一行。标签只留「版本 / 开源或闭源 / 付费价格」三类，不再逐个平台贴 chip。

#### 版本与下载链接的自动同步

`src/data/tools.ts` 只维护**文案和平台清单**，版本号与安装包链接由轮询产出：

- `scripts/sync-releases.mjs`：读取 `tools.ts` 里的 `repo` 字段，串行请求 GitHub `releases/latest`，把 tag、发布时间与产物列表写入 `src/data/releases.json`。
- `src/lib/releases.ts`：构建时把快照合并回目录——`version` 取 tag，`updated` 取发布日期，`downloads` 按 `platform` + 文件名关键词挑选对应产物（装包优先、Windows 排除 arm64、macOS 优先 universal、Android 优先 universal）。
- 没有仓库、没有 release、或轮询失败的工具，沿用 `tools.ts` 里的静态值，构建不会中断。

**轮询策略（固定方案）**：每 2 小时一轮，串行 + ETag + 限流保护，一次性遍历全部仓库，默认上限 50 个。

| 位置 | 作用 |
| --- | --- |
| `.github/workflows/sync-releases.yml` | `cron: 0 */2 * * *` 定时触发，跑完自动提交快照并唤醒 Pages 部署 |
| `scripts/release-sync.json` | `limit`（默认 50，`0` = 不限）、`delayMs`（默认 900）、`maxRetries` |
| 环境变量 `REPO_LIMIT` / `SYNC_DELAY_MS` | 覆盖上面的配置，优先级最高 |
| 仓库变量 `REPO_LIMIT` | 不改代码就能调上限，手动触发时也可在输入框里临时指定 |

限流细节：带 `GITHUB_TOKEN` 时配额 5000 次/小时；命中 304 不计配额；`X-RateLimit-Remaining ≤ 1` 时按 `X-RateLimit-Reset` 睡到下一窗口；403/429 按 `Retry-After` 退避重试，最多 3 次。

本地验证：

```bash
npm run sync                 # 需要能直连 api.github.com
GITHUB_TOKEN=xxx REPO_LIMIT=3 DRY_RUN=1 npm run sync
```

某个工具的包名太乱、关键词匹配不准时，在该条 `downloads` 上加 `assetMatch` 正则片段即可指定，例如 `assetMatch: 'x64-setup\\.exe$'`。


### 网址导航 / 更新日志

- `src/data/nav.ts`：分类（AI、流媒体、社交媒体、电子邮件、网络监控）与站点。
- `src/data/changelog.ts`：日期、标题、条目、标签。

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
