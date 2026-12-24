# 代理工具配置说明（tools.ts）

工具的**人工基线**写在 `src/data/tools.ts`，用 `defineTools([...])` 包起来。围绕它还有两份机器快照，构建时自动合并：

| 文件 | 谁写 | 内容 |
| --- | --- | --- |
| `src/data/tools.ts` | 人 | 文案、图标、仓库地址、平台清单、商店地址、维护状态 |
| `src/data/releases.json` | `npm run sync` | GitHub Releases 最新 tag + 全部产物 |
| `src/data/stores.json` | `npm run sync` | App Store 版本、美区价格、上架日期 |

页面使用的终态由 `src/lib/auto.ts` 的 `defineTool()` 在**构建时**生成：配置里字段都写全，但值是占位符（`'{version}'`、`'{file}'`、`'{url}'`、`'{price}'`），构建时替换成上游真实数据，所以不会写过期的版本号或链接。

---

## 新增一个客户端（完整流程）

1. **准备素材**：正方形 PNG 放到 `public/images/tools/`，最长边 512，文件名用英文（如 `NewClient.png`）。没有图标就让 `mark` 兜底。
2. **写一条配置**：在 `src/data/tools.ts` 的 `defineTools([...])` 数组里追加（放在你想展示的位置，顺序就是页面顺序）：

```ts
{
  slug: 'new-client',                       // URL 片段，小写字母+连字符，全局唯一
  name: 'New Client',                       // 显示名
  tagline: '一句话定位',
  description: '两三百字的介绍，卡片摘要与详情页共用。',
  logo: '/images/tools/NewClient.png',
  mark: { text: 'NC', from: '#4b6cb7', to: '#182848' },   // 无 logo 时必填
  repo: 'https://github.com/owner/new-client',            // 有仓库就会自动抓版本与安装包
  license: 'open',                                        // open 开源 / closed 闭源或商店版；有仓库协议时可省
  status: 'active',                                       // 维护中；停更改 'stopped'
  version: '{version}',                                   // 占位符，由构建时填
  licenseSpdx: 'GPL-3.0',                                 // 可选：LICENSE 带附加条款、GitHub 给不出 SPDX 时才写
  highlights: ['特点一', '特点二'],
  downloads: [
    { platform: 'Windows', format: 'EXE', file: '{file}', url: '{url}' },
    { platform: 'macOS',   format: 'DMG', file: '{file}', url: '{url}' },
    { platform: 'Linux',   format: 'DEB', file: '{file}', url: '{url}' },
  ],
}
```

如果有 iOS 商店版，再补一行（**只有商店地址是写死的**）：

```ts
    {
      platform: 'iOS',
      format: 'App Store',
      store: 'us',
      url: 'https://apps.apple.com/us/app/id000000000',   // 换成真实商店页地址
      price: '{price}',
    },
```

3. **跑一次同步**（第一次必须，否则缓存里没有这个仓库，下载区会是空的）：

```powershell
npm run sync
```

4. **本地验证**：`npm run dev` 打开 `/tools/new-client/`，确认版本号是上游最新 tag、每个平台的安装包文件名落在该 tag 的目录下、跳链可下载。
5. **提交**：`tools.ts`、`releases.json`、`stores.json`、图片一起 commit push，`deploy.yml` 会自动发布。

**删掉一个工具**：从数组里移除该条 + 删 `public/images/tools/` 下对应图即可；`releases.json` 里多出来的仓库快照会在下一轮 sync 时不再更新，不影响页面。

---

## 字段速查（Tool）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `slug` | ✅ | URL 片段，`/tools/new-client`，小写字母/数字/连字符 |
| `name` | ✅ | 客户端名，卡片标题与详情页 H1 |
| `license` | 可选 | `'open'` 开源 / `'closed'` 闭源（含商店版）；仓库有协议时自动判为开源 |
| `licenseSpdx` | 可选 | 协议标识手动覆盖，如 LICENSE 带附加条款时的 `'GPL-3.0'` |
| `downloads` | ✅ | 下载声明数组，见下一节；可以只有一个平台 |
| `status` | 可选 | `'active'` 维护中 / `'stopped'` 停止维护；不写默认 `active`，停更必须显式写 |
| `repo` | 强烈建议 | 完整仓库地址（`https://github.com/owner/repo`）。有它才能自动抓版本与安装包 |
| `updated` | **不要写** | 由 Release 发布日 / App Store 上架日自动取最新；都没有才退回全站默认日期 |
| `version` | 写占位符 | 写 `'{version}'`，构建时替换为 Releases tag / App Store 版本；占位符不是空值，能看出这里配了版本 |
| `tagline` | 可选 | 一句话定位 |
| `description` | 可选 | 简介，供卡片摘要与详情页正文 |
| `logo` | 可选 | 图标路径 |
| `mark` | 条件必填 | 无 `logo` 时的字母色块：`{ text, from, to }` |
| `homepage` | 可选 | 官网地址 |
| `highlights` | ✅ | 特点条目数组，详情页亮点区块；至少写一条 |
| `gallery` | 可选 | 软件截图（App Store 式），可综合展示或按 Windows/macOS/Linux/Android/iOS 分组，支持视频。见 [gallery.README.md](./gallery.README.md) |
| `recommended` | 可选 | `true` 进首页推荐位（不影响排序） |
| `rank` | 可选 | 常用权重，数字越小越靠前（如 `rank: 1`）。不写就走 A-Z 自动排序 |
| `feedback` | 可选 | 详情页反馈区形态：`both`（默认）/ `comments-only` / `reactions-only` / `none`，不写 = 评论 + 表情都开。见 [feedback.ts](./feedback.ts) |

---

## 排序规则

`tools.ts` 里数组的**位置不影响顺序**，导出时统一由 `src/lib/sort.ts` 的 `sortByRankThenName` 计算：

1. **常用（手动权重）**：写 `rank: 1`、`rank: 2`……数字越小越靠前；不写视为无限大，排在所有写了的后面。当前前四：Clash Verge Rev → Clash Party（原 Mihomo Party）→ Clash Meta for Android → Shadowrocket。
2. **自动排序（A-Z）**：`rank` 相同或都没写时按 `name` 排，先分桶（英文/数字整体在中文前面），桶内英文按小写字符串、中文按无声调全拼比较。

`recommended` 只控制首页推荐位，不参与排序；新增工具直接追加到数组末尾也不会乱序。

---

## 下载声明：字段写全，值用占位符

`downloads` 里每条都写成完整对象，字段一个都不省，值用占位符交给构建时填：

```ts
{ platform: 'Windows', format: 'EXE', file: '{file}', url: '{url}' }
{ platform: 'macOS',   format: 'DMG', file: '{file}', url: '{url}' }
{ platform: 'Android', format: 'APK', file: '{file}', url: '{url}' }
{ platform: 'iOS',     format: 'IPA', file: '{file}', url: '{url}' }   // 仓库自己发 ipa 时才用
{ platform: 'Windows', format: 'EXE', file: '{file}', url: '{url}', assetMatch: 'x64-setup\\.exe$' }
{ platform: 'iOS', format: 'App Store', store: 'us', url: 'https://apps.apple.com/us/app/id932747118', price: '{price}' }
```

| 占位符 | 会被替换成 | 来源 |
| --- | --- | --- |
| `'{version}'` | `v2.5.10` / `2.2.93` | Releases 最新 tag，或 App Store 当前版本 |
| `'{file}'` | `Clash.Verge_2.5.10_x64-setup.exe` | releases.json 里该 tag 的产物文件名 |
| `'{url}'` | `https://github.com/.../releases/download/v2.5.10/...` | 同一个产物的下载地址 |
| `'{price}'` | `US$2.99` / `免费` | stores.json（美区 iTunes Lookup） |

`price` 允许直接写死：商店只标「免费 + 内购」、但实际有买断门槛的（如 Surge 的 US$49.99 一次性授权），写死文案会覆盖 Lookup 查到的「免费」，同时决定卡片上的价格角标。

写死的只有两处：**GitHub 仓库地址**（`repo`）和 **App Store 商店页地址**（`url`）。前者不写就找不到发行版和产物，后者不写就查不到版本与价格。

补充规则：

- **占位符不是空值**：它明确表示「这里由程序填」，页面渲染前一定会被替换；配置里没有 `url: ''` 这种看着像漏填的写法。
- **挑不到产物时整行丢弃**，不会渲染过期链接。所以新增工具后先跑 `npm run sync`。
- `format` 只是兜底标签，挑到产物后按真实后缀显示（`.exe` → EXE、`.appimage` → AppImage）。
- 同一平台想区分版本（比如旧系统专用包），加 `assetMatch` 写正则；不写就按下面这套评分自动挑。
- iOS 商店条目的价格由 App Store 回填，不要手写成固定价格。
- 商店地址写错或应用下架时：该条目降级为「无版本、无价格」，但商店入口仍然可用。
- 缓存查不到版本、又必须显示时，才把 `'{version}'` 换成真实值兜底。

---

## 示例：全字段工具配置

下面这条把 `ToolSpec` 里可手写的字段全部写出来，含五个平台的下载声明、`assetMatch`、商店条目和 `gallery`。`updated` 故意不写，交给构建自动取。

```ts
{
  slug: 'new-client',
  name: 'New Client',
  tagline: '一句话定位',
  description: '两三百字的介绍，卡片摘要与详情页共用。',
  logo: '/images/tools/ClashVerge.png', // 示例复用现有图，实际换成 /images/tools/NewClient.png
  mark: { text: 'NC', from: '#4b6cb7', to: '#182848' },

  repo: 'https://github.com/owner/new-client', // 换成真实仓库，才能抓 Release
  homepage: 'https://example.com/new-client',
  license: 'open', // 仓库有协议时可省，会按 SPDX 自动判
  licenseSpdx: 'GPL-3.0', // 仅在 GitHub 给不出 SPDX 或带附加条款时手写
  status: 'active', // 停更改成 'stopped'
  version: '{version}',
  recommended: true,
  highlights: ['特点一', '特点二', '特点三'],

  gallery: {
    layout: 'platform',
    autoPlatform: true,
    shots: [
      { src: '/images/software/clashverge-light.webp', alt: 'Windows 主界面', platform: 'Windows' },
      { src: '/images/software/clashverge-dark.webp', alt: '深色模式', platform: 'Windows' },
    ],
  },

  downloads: [
    {
      platform: 'Windows',
      format: 'EXE',
      file: '{file}',
      url: '{url}',
      assetMatch: 'x64-setup\\.exe$', // 可选：一个平台有多个包时精确锁定
    },
    { platform: 'macOS', format: 'DMG', file: '{file}', url: '{url}' },
    { platform: 'Linux', format: 'AppImage', file: '{file}', url: '{url}' },
    { platform: 'Android', format: 'APK', file: '{file}', url: '{url}' },
    {
      platform: 'iOS',
      format: 'App Store',
      store: 'us',
      url: 'https://apps.apple.com/us/app/example/id000000000', // 换成真实商店页
      price: '{price}',
    },
  ],
}
```

说明：

- `updated` 不写；`version` 写占位符，实际版本由 Releases / App Store 回填。
- `downloads` 里 GitHub 平台字段统一用 `{file}` / `{url}`，只有 iOS 商店条目的 `url` 是真实商店页。
- 没有 iOS 商店版就删掉 iOS 那一行；没有某个平台也直接删掉对应对象，不用留空。
- `gallery` 不写就不显示截图区块；视频卡加 `video` / `poster`，写法见 [gallery.README.md](./gallery.README.md)。

---

## 自动获取规则

**挑包评分**（从高到低）：

- Windows：`setup/installer` 的 `.exe` > 普通 `.exe` > `.msi` > `.zip` > `.7z`；`x64/amd64` 加分，`arm64` 减分；`win7/win8/legacy`、`fixed-webview` 这类变体扣分。
- macOS：`.dmg` > `.pkg` > `.zip`；`universal` 加分，`arm64` 次之；`catalina/mojave/legacy` 扣分。
- Linux：`.deb` > `.appimage` > `.rpm` > `.tar.gz`；`amd64` 加分。
- Android：`universal` apk > `arm64-v8a` > 其他；`legacy` 扣分。
- iOS：只认 `.ipa`，其余一律不选（商店条目走 `app()`）。
- 通用排除：`symbols`、`checksums`、`sha256`、`.sig`、`.txt`、`.json`、`.yml`、`.md` 等不是安装包的文件。
- 同分时取文件名更短的那个（通常是主包而不是变体）。

**版本与日期**：`version` 取该仓库 `releases/latest` 的 `tag_name`（自动去掉 `mobile-`、`android-` 这类前缀）；`updated` 自动取软件自己的发布日期（Release 发布日 → App Store 上架日），两者都没有才退回全站默认日期，**不需要手写**。**协议** 取 `/repos/{repo}` 的 `license.spdx_id`，轮询时抓一次就缓存，不会重复占配额。

**价格**：iOS 由 `itunes.apple.com/lookup` 回填，`$` 开头的显示为付费标签。

---

## 维护状态

- `status: 'active'`：维护中。详情页标签显示绿点「维护中」，卡片不打标。
- `status: 'stopped'`：停止维护。详情页显示灰点「停止维护」，卡片底部额外出现一个灰色小标签，提醒用户别再选它。

判断标准：仓库半年以上没有新 release、官方公告停更、或作者明确弃坑，就改成 `stopped`。改状态只动 `tools.ts`，不必动缓存。

---

## 本地排错

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 下载区是空的 | 缓存里没这个仓库 | `npm run sync`，或临时写 `version` 兜底 |
| 版本号还是旧的 | 缓存是上一轮的 | 重跑 `npm run sync`；Actions 每 2 小时一轮 |
| 挑到了奇怪的包 | 评分规则的边界情况 | 在对应下载对象里加 `assetMatch: '正则'` 精确锁定 |
| GitHub 接口 403 | 出口 IP 配额耗尽 | 加 `GITHUB_TOKEN`，或 `GITHUB_MIRROR=https://gh-proxy.com/https://api.github.com` |
| 商店没版本/价格 | 应用下架或 id 写错 | 核对 `apps.apple.com/.../idXXXXXXXX` 里的数字 |

命令速查：

```powershell
npm run sync                 # 全量同步 Releases + App Store
$env:DRY_RUN="1"; npm run sync   # 只打印挑了哪些包，不写文件
npm run check                # 类型检查
npm run build                # 构建（会真正合并快照）
```

---

## 素材约定

图标放 `public/images/tools/`，必须是真 PNG（WebP 改后缀会被部分浏览器拒），正方形，最长边 512。名字建议与 `slug` 对应，便于查找。

---

## 类目（category / tv）

`category` 决定条目在工具页的哪一栏、详情页的入口形态，默认 `'client'`：

| 值 | 含义 | 获取方式 |
| --- | --- | --- |
| `client` | 有独立安装包的客户端 | 按平台列官方 Release / App Store |
| `router` | OpenWrt / LuCI 插件，如 OpenClash、ShellCrash | 仓库或 `.ipk` 进固件，没有单文件下载 |
| `dashboard` | Web 控制面板，如 Metacubexd、S-UI | 部署后浏览器访问，没有安装包 |
| `harmony` | HarmonyOS NEXT 原生客户端 | 发布的是未签名 HAP，需自签名 |

`tv: true` 只作标记，把 tvOS 版客户端（Surge、Loon 等）归进工具页「电视端」筛选。它不是新的 `category`，条目的平台列表仍然照旧写。

`category` 不是 `client` 时，`downloads` 一律留空数组，卡片与详情页会自动改文案（右下角写「OpenWrt 插件 / Web 面板 / HAP · 自签名」，按钮写「项目主页」），详情页把下载区换成「获取方式」块。**不要为了凑齐下载区去硬塞一个无关的 zip / ipk 直链。**

图标找不到官方 logo 时写 `mark: { text, from, to }` 生成字母标，不要拿仓库作者的个人头像顶替；项目自己的组织头像（品牌方自己设的 GitHub 组织图）算官方 logo，可以用。

---

## App Store 截图（appshots.json）

`src/data/appshots.json` 是按 App Store id 存的截图索引，图片在 `public/images/shots/<slug>/`：

```json
{
  "932747118": {
    "slug": "shadowrocket",
    "name": "Shadowrocket",
    "iphone": ["/images/shots/shadowrocket/iphone-1.webp"],
    "ipad": ["/images/shots/shadowrocket/ipad-1.webp"],
    "tv": ["/images/shots/shadowrocket/tv-1.webp"]
  }
}
```

详情页会自动按 iPhone / iPad / Apple TV 分组建画廊，手机、平板、电视只显示自己那组，桌面三组都显示。图片是 `scripts/fetch-app-shots.py` 从 iTunes lookup 拉 520px 宽版本转的 webp，构建时不联网；应用换图后重跑一次脚本即可。
