# tools.ts 配置说明

客户端数据写在 `src/data/tools.ts` 的 `tools` 数组，类型见 `types.ts` 的 `Tool` / `ToolDownload`。

**原则：不写的字段不显示，不要写占位文案。**

## 字段速查

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `slug` | ✅ | URL 片段，`/tools/clash-verge` |
| `name` | ✅ | 客户端名 |
| `version` | ✅ | 版本号，如 `v2.5.10`，显示在卡片与详情页 |
| `license` | ✅ | `'open'` 开源 / `'closed'` 闭源（含商店版） |
| `updated` | ✅ | 信息同步日期 `YYYY-MM-DD` |
| `downloads` | ✅ | 安装包数组，见下表 |
| `tagline` | 可选 | 一句话定位，显示在卡片标题下与详情页副标题 |
| `description` | 可选 | 简介段落，卡片摘要与详情页正文都用它 |
| `logo` | 可选 | 图标路径，`public/images/tools/xxx.png`，正方形、512 以内 |
| `mark` | 条件必填 | 字母色块兜底，有 `logo` 可省，没 `logo` 建议写 |
| `repo` | 可选 | GitHub 仓库，如 `clash-verge-rev/clash-verge-rev` |
| `homepage` | 可选 | 官网地址 |
| `highlights` | 可选 | 特点条目数组，详情页亮点区块 |
| `recommended` | 可选 | `true` 进首页推荐位 |

## downloads[] 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `platform` | ✅ | `Windows` / `macOS` / `Linux` / `Android` / `iOS` |
| `format` | ✅ | `EXE`、`MSI`、`DMG`、`PKG`、`ZIP`、`APK`、`DEB`、`App Store` |
| `url` | ✅ | 下载地址或商店链接 |
| `file` | 可选 | 安装包文件名，用于展示与 GitHub 产物匹配 |
| `price` | 可选 | 商店标价，如 `US$2.99`；免费写 `免费` |
| `store` | 可选 | 商店区域，目前 iOS 用 `'us'` |
| `assetMatch` | 可选 | 从 GitHub Release 产物挑包的正则片段；不写按 `platform + file` 自动匹配 |

## 示例：完整条目

```ts
{
  slug: 'clash-verge',
  name: 'Clash Verge Rev',
  tagline: 'Rust 内核的桌面 Clash 客户端',
  description: '基于 Tauri 的桌面客户端，内置 Mihomo 内核，支持订阅、规则分流与 TUN 模式。',
  logo: '/images/tools/ClashVerge.png',
  mark: { text: 'CV', from: '#60a5fa', to: '#2563eb' },
  repo: 'clash-verge-rev/clash-verge-rev',
  homepage: 'https://clash-verge-rev.github.io/',
  license: 'open',
  version: 'v2.5.10',
  updated: '2026-11-30',
  downloads: [
    { platform: 'Windows', format: 'EXE', file: 'Clash.Verge_x64-setup.exe', url: 'https://github.com/.../releases', assetMatch: 'x64-setup.exe' },
    { platform: 'macOS', format: 'DMG', url: 'https://github.com/.../releases' },
    { platform: 'Linux', format: 'DEB', url: 'https://github.com/.../releases' },
  ],
  highlights: ['内置 Mihomo 内核', '支持 TUN 模式与订阅批量管理', 'Rust + Tauri，占用低'],
  recommended: true,
}
```

## 示例：最简条目

```ts
{
  slug: 'mini',
  name: 'Mini Client',
  license: 'open',
  version: 'v1.0.0',
  updated: '2026-12-01',
  downloads: [{ platform: 'Windows', format: 'EXE', url: 'https://example.com/mini.exe' }],
}
```

卡片上只有图标（首字母灰块）、名称、系统图标、安装包数与版本；详情页没有副标题、简介和亮点区块。

## 示例：商店版（iOS 美区）

```ts
{
  slug: 'shadowrocket',
  name: 'Shadowrocket',
  license: 'closed',
  version: 'v2.2.41',
  updated: '2026-11-30',
  downloads: [
    { platform: 'iOS', format: 'App Store', url: 'https://apps.apple.com/us/app/id932747118', price: 'US$2.99', store: 'us' },
  ],
}
```

## 版本号与下载链接怎么更新

`version` 和 `downloads[].url` 写在这里只是**兜底值**，页面真正展示的是 `src/data/releases.json` 快照合并后的结果（`src/lib/releases.ts` 的 `applyReleases()`）。流程：

1. `scripts/sync-releases.mjs` 从本文件正则抽出 `slug` + `repo`（所以**不要把这个文件拆成多份**，否则脚本抽不到）
2. 拉每个仓库的 `releases/latest`，带 ETag 条件请求，命中 304 不占配额
3. 按平台给产物打分挑主包（`x64-setup.exe` > `.exe` > `.zip`；`dmg` > `pkg`；`deb` > `AppImage`；`universal` apk 优先，legacy / win7 / catalina 这类变体会扣分）
4. 写回 `releases.json`，构建时覆盖 `version`、`updated`、每个平台的文件名与链接

跑法：

```bash
npm run sync                    # 全量；仓库多时可用 REPO_LIMIT=0/3 控制
DRY_RUN=1 npm run sync          # 只看挑了哪些包，不写文件
```

国内本机跑不通 `api.github.com` 时，按顺序试：

- `HTTPS_PROXY=http://127.0.0.1:7897`
- `GITHUB_MIRROR=https://gh-proxy.com/https://api.github.com`（覆盖 API 地址）
- `GITHUB_TOKEN=<PAT>`（配额从 60/小时提到 5000/小时；配额耗尽时脚本默认直接失败，不再傻等几十分钟）

GitHub Actions 上不用配这些，`.github/workflows/sync-releases.yml` 每 2 小时跑一轮、提交 `releases.json` 后自动触发部署。

## 素材约定

图标放 `public/images/tools/`，必须是真 PNG（WebP 改后缀会被部分浏览器拒），正方形，最长边 512。
