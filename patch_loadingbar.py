"""一次性补丁：接入顶部加载条（用完即删）"""
import io

CSS = """/* ---------- 顶部加载条（ClientRouter 换页） ---------- */
.loading-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
}

.loading-bar.is-visible {
  opacity: 1;
}

.loading-bar__fill {
  position: relative;
  height: 100%;
  width: 100%;
  transform: scaleX(0);
  transform-origin: 0 50%;
  border-radius: 0 999px 999px 0;
  /* 长渐变 + 色带平移：看起来像液体在管子里被推着走 */
  background: linear-gradient(
    90deg,
    #ff2d95 0%,
    #ff9f45 14%,
    #ffe066 28%,
    #43e97b 44%,
    #38f9d7 58%,
    #4cc9f0 72%,
    #b388ff 88%,
    #ff2d95 100%
  );
  background-size: 220% 100%;
  animation: loading-flow 1.5s linear infinite;
  box-shadow:
    0 0 10px rgba(76, 201, 240, 0.55),
    0 0 20px rgba(179, 136, 255, 0.4);
}

/* 前沿一点高光，像液体的头部顶着走 */
.loading-bar__fill::after {
  content: '';
  position: absolute;
  right: -8px;
  top: -4px;
  width: 26px;
  height: 11px;
  border-radius: 50%;
  filter: blur(6px);
  background: radial-gradient(circle, #f0fbff 0%, rgba(255, 255, 255, 0) 72%);
  opacity: 0.95;
}

@keyframes loading-flow {
  from {
    background-position: 0% 50%;
  }
  to {
    background-position: 220% 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-bar__fill {
    animation: none;
  }
}

"""

with io.open('src/styles/global.css', encoding='utf-8') as fh:
    css = fh.read()
if '.loading-bar {' in css:
    raise SystemExit('CSS already present')
anchor = '.page-aurora {'
if anchor not in css:
    raise SystemExit('css anchor missing')
css = css.replace(anchor, CSS + anchor, 1)
with io.open('src/styles/global.css', 'w', encoding='utf-8') as fh:
    fh.write(css)

with io.open('src/layouts/BaseLayout.astro', encoding='utf-8') as fh:
    layout = fh.read()
old_import = "import ImageZoom from '../components/ImageZoom.astro';"
if old_import not in layout:
    raise SystemExit('layout import anchor missing')
layout = layout.replace(
    old_import,
    old_import + "\nimport LoadingBar from '../components/LoadingBar.astro';",
    1,
)
old_body = """    {aurora && <div class="page-aurora" aria-hidden="true"></div>}
    <SiteHeader />"""
new_body = """    {aurora && <div class="page-aurora" aria-hidden="true"></div>}
    <LoadingBar />
    <SiteHeader />"""
if old_body not in layout:
    raise SystemExit('layout body anchor missing')
layout = layout.replace(old_body, new_body, 1)
with io.open('src/layouts/BaseLayout.astro', 'w', encoding='utf-8') as fh:
    fh.write(layout)

print('OK')
