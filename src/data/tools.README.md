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

## 素材约定

图标放 `public/images/tools/`，必须是真 PNG（WebP 改后缀会被部分浏览器拒），正方形，最长边 512。
