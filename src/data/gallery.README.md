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

渲染结果：一行三列卡片，多于三张时右侧出现「下一组」箭头（无滚动条、不能拖拽），点任意一张进全屏预览。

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
    { src: '/images/airports-imgs/naixi-plans.webp', alt: '基础服务三档套餐' },
    { src: '/images/airports-imgs/naixi-air.webp', alt: '轻量级基础服务' },
    { src: '/images/airports-imgs/naixi-addon.webp', alt: '附加服务与流媒体会员' },
  ],
},
```

在最后一条上加 `video: '/xxx/demo.mp4'` 和 `poster: '/xxx/cover.webp'`，这张卡就变成视频：缩略图显示播放按钮，点开后在全屏层里播放，带原生控制条。

## 示例 2：分类截图（按系统，默认全显示）

```ts
gallery: {
  layout: 'platform',
  shots: [
    { src: '/images/software/clashverge-win-1.png', alt: 'Windows 主界面', platform: 'Windows' },
    { src: '/images/software/clashverge-win-2.png', alt: 'Windows 设置页', platform: 'Windows' },
    { src: '/images/software/clashverge-mac-1.png', alt: 'macOS 主界面', platform: 'macOS' },
    { src: '/images/software/clashverge-linux-1.png', alt: 'Linux 主界面', platform: 'Linux' },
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

## 预览行为（已内置，不用额外配置）

- 图片：点卡片 → 全屏预览，支持滚轮/双指缩放；**普通拖动不会移动图片**，只有按住空格或缩放后才可以平移，避免误触。
- 视频：点卡片 → 同一层内联播放，`disablepictureinpicture` + `playsinline`，**不会弹小窗、不做画中画**，关闭时自动暂停并清掉 `src`。
- 卡片行本身：不显示滚动条、不能拖拽翻页，只用左右箭头翻一页。
- 收起：点背景、点右上角 ×、按 Esc。

## 素材建议

- 图片放 `public/images/airports-imgs/`（机场）或 `public/images/software/`（工具），文件名用 `slug-用途.png`。
- 尺寸：宽 1600px 左右，比例 16:10 或 16:9；单张控制在 300KB 内，用 PNG/WebP。
- 卡片容器是 16:10，图片按 contain 缩放，**比例差太多会留灰边**，所以截图尽量统一比例。
- 视频：mp4（H.264）优先，≤10MB，配一张同尺寸封面；不建议放 gif（体积大且不能暂停）。
- 只放真实截图，不要用占位图或示意图冒充。

