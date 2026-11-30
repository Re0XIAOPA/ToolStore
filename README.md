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
│  ├─ tools.ts       代理客户端与各平台安装包
│  ├─ nav.ts         网址导航分类与站点
│  └─ changelog.ts   更新日志
├─ layouts/          BaseLayout（SEO / OG / favicon）
├─ lib/              路径与日期工具
├─ pages/            首页、机场、工具、导航、更新日志、404
└─ styles/           global.css
public/
├─ images/airports       机场 logo
├─ images/airports-imgs  套餐截图与测试报告
├─ images/tools          客户端 logo
└─ images/software       导航站图标
```

## 内容维护

### 机场

编辑 `src/data/airports.ts`。一个机场包含：

- `name` / `tagline` / `description`
- `lines`：`first`（一线大机场）、`dedicated`（专线）、`direct`（直连）、`transit`（中转）
- `nodes`：地区、接入方式、倍率
- `protocols`
- `site` / `channel` / `group`
- `plans`：名称、流量、购买方式（可多选月付 / 季付 / 半年付 / 年付 / 一次性 / 按量）、速率、设备、参考价格
- `planShots`：套餐截图路径
- `reports`：测试报告截图路径

套餐在桌面端显示为表格，移动端自动切换为卡片列表；截图放在可折叠区。图片放入 `public/images/airports-imgs/`，路径写 `/images/airports-imgs/xxx.png`，渲染时会自动加部署前缀。

### 代理客户端

编辑 `src/data/tools.ts`。`downloads` 中每一项包含：

```ts
{ platform: 'Windows', format: 'EXE', file: 'Clash.Verge_2.5.10_x64-setup.exe', url: '...' }
```

详情页按平台与格式逐行列出文件名和下载入口，平台图标由 `OsIcon.astro` 渲染。页面加载后会识别访问者的操作系统，把顶部“直接下载”按钮直接指向对应平台的第一个安装包，并高亮当前系统的下载行；没有匹配包时回退到“查看全部安装包”。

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

## 说明

本站仅整理公开信息，不提供任何代理或加速服务，不托管安装包；所有下载链接指向官方仓库或应用商店。请遵守所在地法律法规。
