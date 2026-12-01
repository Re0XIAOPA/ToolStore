# gallery 页面截图说明

`gallery` 是机场详情页「页面截图」和工具详情页「软件截图」共用的字段，放在 `Airport` / `Tool` 条目里，**整体可选**，不写或 `shots` 为空就整块不渲染（不留占位）。

作用：让用户先看清“官网/后台长什么样”“软件界面长什么样”，像 App Store 商品页那一排截图。

## 最小写法

```ts
gallery: {
  shots: [
    { src: '/images/airports-imgs/fscloud-1.png', alt: '官网首页' },
    { src: '/images/airports-imgs/fscloud-2.png', alt: '套餐列表' },
  ],
},
```

渲染结果：一行固定宽度的小卡（宽屏下能显示四张半），比例跟素材走 —— 16:9、16:10 的横图各自短一点，9:16 的竖图自然变高，卡片顶部对齐。多于可视宽度时出现左右箭头，也可以按住鼠标左右拖动；点任意一张进全屏预览。

当前没有条目带截图（奶昔、Clash Verge 的示例图已清理），写 `gallery` 就会自动出现这个区块。

## 字段

### gallery

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `shots` | ✅ | 截图条目数组；空数组等于不显示 |
| `layout` | 可选 | `'row'`（默认）= 综合截图，不分系统，一行展示；`'platform'` = 按系统分组，每组一个小标题 |
| `autoPlatform` | 可选 | 仅 `layout: 'platform'` 有意义。`true` 时按访问设备的 UA 只显示对应系统的分组（通用组始终显示）；**默认 `false`，所有分组都显示** |

### shots[]

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `src` | ✅ | 图片地址；视频条目也写它，作为封面兜底 |
| `video` | 可选 | 视频地址（`.mp4` / `.webm`）。写了这张卡就按视频渲染，点击后在全屏层内联播放 |
| `poster` | 可选 | 视频封面图，不写就用 `src` |
| `alt` | 可选 | 无障碍说明，也是悬停/预览时的语义描述 |
| `platform` | 可选 | 分类截图用：`Windows` / `macOS` / `Linux` / `Android` / `iOS`（大小写、`mac`/`osx`/`win` 这类简写都认）。不写归到「通用」组 |

## 示例 1：综合截图（机场官网 / 价目表）

```ts
gallery: {
  shots: [
    { src: '/images/airports-imgs/<slug>-home.webp', alt: '官网首页' },
    { src: '/images/airports-imgs/<slug>-plans.webp', alt: '套餐与价目表' },
    { src: '/images/airports-imgs/<slug>-dash.webp', alt: '用户后台' },
  ],
},
```

在最后一条上加 `video: '/xxx/demo.mp4'` 和 `poster: '/xxx/cover.webp'`，这张卡就变成视频：缩略图显示播放按钮，点开后在全屏层里播放，带原生控制条。

## 示例 2：分类截图（按系统，默认全显示）

```ts
gallery: {
  layout: 'platform',
  shots: [
    { src: '/images/software/<slug>-win-1.webp', alt: 'Windows 主界面', platform: 'Windows' },
    { src: '/images/software/<slug>-win-2.webp', alt: 'Windows 设置页', platform: 'Windows' },
    { src: '/images/software/<slug>-mac-1.webp', alt: 'macOS 主界面', platform: 'macOS' },
    { src: '/images/software/<slug>-linux-1.webp', alt: 'Linux 主界面', platform: 'Linux' },
  ],
},
```

分组顺序固定为 通用 → Windows → macOS → Linux → Android → iOS；没有条目的分组自动跳过。

## 示例 3：按设备自动只显示对应系统

```ts
gallery: {
  layout: 'platform',
  autoPlatform: true,
  shots: [ /* 同上，带 platform */ ],
},
```

Windows 用户只看到 Windows 组（+ 通用组），iOS 用户只看到 iOS 组。**不开这个开关就全显示**，适合官网/网页类产品（机场基本都用全显示）。

## 示例 4：全字段案例（含视频卡）

这个对象把 `Gallery` 与 `GalleryShot` 的所有字段都写出来：`layout`、`autoPlatform`、`src`、`alt`、`video`、`poster`、`platform`。

```ts
gallery: {
  layout: 'platform',
  autoPlatform: true,
  shots: [
    { src: '/images/software/clashverge-light.webp', alt: '主界面', platform: 'Windows' },
    { src: '/images/software/clashverge-dark.webp', alt: '深色模式', platform: 'Windows' },
    {
      src: '/images/airports-imgs/fscloud-1.png',
      video: '/images/airports-imgs/demo.mp4', // 换成真实视频；没有视频就删掉 video / poster
      poster: '/images/airports-imgs/fscloud-1.png',
      alt: '后台操作演示',
      platform: 'Windows',
    },
  ],
},
```

- 视频卡里的 `src` 仍然要写，作为封面兜底；有 `poster` 时优先用 `poster`。
- 机场官网截图一般用 `layout: 'row'`，不需要 `autoPlatform` 和 `platform`；软件截图需要按系统分组时才用 `'platform'` 这套。

## 预览行为（已内置，不用额外配置）

- 图片：点卡片 → 全屏预览，支持滚轮/双指缩放；**普通拖动不会移动图片**，只有按住空格或缩放后才可以平移，避免误触。
- 视频：点卡片 → 同一层内联播放，`disablepictureinpicture` + `playsinline`，**不会弹小窗、不做画中画**，关闭时自动暂停并清掉 `src`。
- 卡片行本身：不显示滚动条；可左右箭头翻页，也可以按住鼠标拖动；拖超过 6px 会拦掉点击，不会误开大图。
- 收起：点背景、点右上角 ×、按 Esc。

## 素材建议

- 图片放 `public/images/airports-imgs/`（机场）或 `public/images/software/`（工具），文件名用 `slug-用途.webp`。
- 尺寸：横图宽 1600px 左右即可；比例不必统一，16:9 / 16:10 / 9:16 都能放，卡片按素材比例显示，不会留灰边。
- 单张控制在 300KB 内，用 WebP 最省。
- 视频：mp4（H.264）优先，≤10MB，配一张同比例封面；不支持播放的设备会退回封面图。
- 只放真实截图，不要用占位图或示意图冒充。

