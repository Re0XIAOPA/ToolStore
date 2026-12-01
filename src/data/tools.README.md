# 代理工具配置说明（tools.ts）

工具的**人工基线**写在 `src/data/tools.ts`，用 `defineTools([...])` 包起来。围绕它还有两份机器快照，构建时自动合并：

| 文件 | 谁写 | 内容 |
| --- | --- | --- |
| `src/data/tools.ts` | 人 | 文案、图标、仓库地址、平台清单、商店地址、维护状态 |
| `src/data/releases.json` | `npm run sync` | GitHub Releases 最新 tag + 全部产物 |
| `src/data/stores.json` | `npm run sync` | App Store 版本、美区价格、上架日期 |

页面使用的终态由 `src/lib/auto.ts` 的 `defineTool()` 在**构建时**生成：版本号、文件名、下载链接、价格都不写在这个文件里，避免写了就过期。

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
  licenseSpdx: 'GPL-3.0',                                 // 可选：LICENSE 带附加条款、GitHub 给不出 SPDX 时才写
  highlights: ['特点一', '特点二'],
  downloads: [
    gh('Windows', 'EXE'),
    gh('macOS', 'DMG'),
    gh('Linux', 'DEB'),
  ],
}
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
| `status` | ✅ | `'active'` 维护中 / `'stopped'` 停止维护；默认 `active`，停更必须显式写 |
| `repo` | 强烈建议 | 完整仓库地址（`https://github.com/owner/repo`）。有它才能自动抓版本与安装包 |
| `updated` | 可选 | 人工兜底日期；正常情况下由发布日 / 上架日自动填充 |
| `version` | 不要写 | 由 Releases tag / App Store 版本自动注入；缓存查不到时才会用到手写值 |
| `tagline` | 可选 | 一句话定位 |
| `description` | 可选 | 简介，供卡片摘要与详情页正文 |
| `logo` | 可选 | 图标路径 |
| `mark` | 条件必填 | 无 `logo` 时的字母色块：`{ text, from, to }` |
| `homepage` | 可选 | 官网地址 |
| `highlights` | 可选 | 特点条目，详情页亮点区块 |
| `recommended` | 可选 | `true` 进首页推荐位（不影响排序） |

---

## 下载声明：`gh()` 与 `app()`

`downloads` 里不放成品链接，只放「要哪个平台」的声明，构建时解析出真实文件与链接。

```ts
gh('Windows', 'EXE')                        // 从该工具 repo 的产物里挑 Windows 主包
gh('macOS', 'DMG')
gh('Linux', 'DEB')
gh('Android', 'APK')
gh('iOS', 'IPA')                            // 仓库自己发 ipa 时才用
gh('Windows', 'EXE', 'x64-setup\\.exe')      // 第三个参数是挑包正则，精确锁定某个产物
app('https://apps.apple.com/us/app/id932747118')   // App Store 条目，只需这一条地址
```

| 写法 | 版本来源 | 链接来源 | 人工要维护的东西 |
| --- | --- | --- | --- |
| `gh(平台, 格式)` | repo 的最新 tag | releases.json 里该 tag 的产物 | 只要仓库地址 |
| `app(商店地址)` | App Store 当前版本 | 商店地址本身 | 只要这条地址（含 id） |

补充规则：

- **挑不到产物时整行丢弃**，不会渲染过期链接。所以新增工具后先跑 `npm run sync`。
- `gh()` 的第二个参数只是「兜底格式标签」，挑到产物后按真实后缀显示（`.exe` → EXE、`.appimage` → AppImage）。
- 同一平台想区分版本（比如旧系统专用包），用第三个参数写正则；不写就按下面这套评分自动挑。
- iOS 商店条目的价格由 App 商店回填（`$2.99` / `免费`），不要手写。
- 商店地址写错或应用下架时：该条目降级为「无版本、无价格」，但商店入口仍然可用。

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

**版本与日期**：`version` 取该仓库 `releases/latest` 的 `tag_name`（自动去掉 `mobile-`、`android-` 这类前缀）；`updated` 优先取软件自己的发布日期（Release 发布日 → App Store 上架日），都没有才用手填日期。**协议** 取 `/repos/{repo}` 的 `license.spdx_id`，轮询时抓一次就缓存，不会重复占配额。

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
| 挑到了奇怪的包 | 评分规则的边界情况 | 用 `gh(平台, 格式, '正则')` 精确锁定 |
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
