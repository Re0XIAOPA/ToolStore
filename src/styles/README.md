# 样式目录（src/styles）说明

全站样式都由 `index.css` 一个入口引入（`src/layouts/BaseLayout.astro` 第 2 行），
里面只有 `@import`，**导入顺序就是层叠顺序**，不要随手调换。

```
src/styles/
├─ index.css         总入口，只放 @import
├─ variables.css     设计变量：颜色、字体、圆角、阴影、间距（:root）
├─ base.css          重置 + 全局排版 + 原子工具类（.stack / .hr / .tip / .page-head）
├─ layout.css        骨架：顶部加载条、导航、底栏
├─ components.css    通用组件：按钮、卡片、图标、机场/工具卡片、分段筛选、搜索框、
│                    排序、图片预览、优惠码、节点地区、截图折叠、动态图标、giscus
├─ pages/            页面独有样式，按页面分
│  ├─ home.css       首页 Hero、三大入口、首页常用客户端、首页更新日志
│  ├─ detail.css     机场/工具详情页（规格表、套餐表、截图、侧栏、下载与镜像）
│  ├─ nav.css        网址导航
│  ├─ changelog.css  更新日志
│  ├─ misc.css       404
│  ├─ docs.css       文档与教程、条款页、文档配图
│  ├─ models.css     模型榜
│  └─ archive.css    归档页与归档横幅
└─ _archive/         旧样式归档，不参与构建
   └─ global-2026-12-12.css
```

## 几条约定

- **新样式放哪**：能多处复用的进 `components.css`；只服务单个页面的进 `pages/<页面>.css`；
  新的颜色/圆角/间距先看 `variables.css` 有没有，能复用就复用，别写死十六进制。
- **响应式就近写**：`@media` 贴在它修饰的模块下面，不集中收口到文件末尾。
  断点目前有 1200 / 1024 / 960 / 900 / 760 / 720 / 700 / 640 / 600 / 560 / 480，
  新写优先选 900 / 760 / 640 / 480 这几档。
- **别在组件里重复写全局类**：`.card` `.chip` `.btn` 这些已经在 `components.css` 定义，
  `.astro` 组件内的 `<style>` 只写自己独有的局部样式。
- **`_archive/` 不参与构建**：没有文件 import 它，Vite 不会打包，也不会进 `dist`。
  只是留档对照用，需要回溯某个旧效果时去里面查。

## 合并后的样子

所有文件最终会被 Vite 合并、压缩，并内联进每个页面的 `<style>`（当前项目没有独立 `.css` 产物）。
所以拆文件只影响可维护性，不影响线上请求数。