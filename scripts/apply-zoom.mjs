// 一次性补丁：移动端图片预览层按真实视口取尺寸（用完删除）
import fs from 'node:fs';

const log = [];
const read = (f) => fs.readFileSync(f, 'utf8');
const write = (f, s) => fs.writeFileSync(f, s);
const must = (s, needle, label) => {
  if (!s.includes(needle)) throw new Error(`anchor missing: ${label}`);
};

// ---------- ImageZoom.astro ----------
let a = read('src/components/ImageZoom.astro');
const before = a;

const helper = `    /** 预览层实际可用的视口尺寸：优先 visualViewport，回退到层自身 / window */
    const viewSize = () => {
      const vv = window.visualViewport;
      const w = Math.round((vv && vv.width) || layer!.clientWidth || window.innerWidth || 1);
      const h = Math.round((vv && vv.height) || layer!.clientHeight || window.innerHeight || 1);
      return { w: w || 1, h: h || 1 };
    };

`;
const applyAnchor = '    const apply = () => {';
must(a, applyAnchor, 'apply()');
a = a.replace(applyAnchor, helper + applyAnchor, 1);

const pair = '      const vw = layer.clientWidth;\n      const vh = layer.clientHeight;';
const pairNew = '      const { w: vw, h: vh } = viewSize();';
const n = a.split(pair).length - 1;
if (n !== 5) throw new Error(`expect 5 vw/vh pairs, got ${n}`);
a = a.split(pair).join(pairNew);

a = a.split('zoomTo(scale * 1.25, layer.clientWidth / 2, layer.clientHeight / 2);').join('zoomTo(scale * 1.25, viewSize().w / 2, viewSize().h / 2);');
a = a.split('zoomTo(scale / 1.25, layer.clientWidth / 2, layer.clientHeight / 2);').join('zoomTo(scale / 1.25, viewSize().w / 2, viewSize().h / 2);');

const swapAnchor = "    document.addEventListener('astro:before-swap', () => close());";
must(a, swapAnchor, 'before-swap');
const refit = `    /** 视口尺寸变化（移动端地址栏、旋转屏、内置浏览器工具栏）时重新贴合 */
    const refit = () => {
      if (!open || videoMode) return;
      // 用户已经缩放/拖动时不打断当前手势
      if (Math.abs(scale - 1) > 0.001 || Math.abs(tx) > 0.5 || Math.abs(ty) > 0.5) return;
      fit();
      apply();
    };
    window.addEventListener('resize', refit);
    window.addEventListener('orientationchange', () => window.setTimeout(refit, 220));
    window.visualViewport?.addEventListener('resize', refit);

`;
a = a.replace(swapAnchor, refit + swapAnchor, 1);

if (a === before) throw new Error('ImageZoom.astro unchanged');
write('src/components/ImageZoom.astro', a);
log.push('OK ImageZoom.astro');

// ---------- global.css ----------
let c = read('src/styles/global.css');
const cssOld = `.zoom-layer {
  position: fixed;
  inset: 0;
  z-index: 300;`;
const cssNew = `.zoom-layer {
  position: fixed;
  inset: 0;
  /* 移动端/内置浏览器里 fixed 元素偶尔只按初次布局取高，显式给宽高兜底 */
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: 100vw;
  z-index: 300;`;
must(c, cssOld, 'zoom-layer block');
c = c.replace(cssOld, cssNew);

const openAnchor = '.zoom-layer.is-open {';
must(c, openAnchor, 'is-open');
const mobileBg = `/* 手机上背景再压暗一点，避免背后页面透出来显得像没盖住 */
@media (max-width: 640px) {
  .zoom-layer {
    background: rgba(8, 10, 14, 0.97);
  }
}

`;
c = c.replace(openAnchor, mobileBg + openAnchor, 1);
write('src/styles/global.css', c);
log.push('OK global.css');

console.log(log.join('\n'));
