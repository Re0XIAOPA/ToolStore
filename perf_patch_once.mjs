// 一次性补丁：① 卡片图标用 192px WebP 小图 ② 去掉 60s 轮询改前台判定（用完即删）
import fs from 'node:fs';

function patch(p, pairs) {
  let s = fs.readFileSync(p, 'utf8');
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error(`anchor missing in ${p}: ${a.slice(0, 60)}`);
    s = s.replace(a, b);
  }
  fs.writeFileSync(p, s);
}

patch('src/components/AppIcon.astro', [
  [
    'const isBare = bare && Boolean(logo);',
    `const isBare = bare && Boolean(logo);
// 卡片/列表里的小图标走 192px 的 WebP 小图，详情页大图仍用原图，减少首屏字节与解码开销
const smallLogo = logo && /\\.(png|jpe?g)$/i.test(logo) ? logo.replace(/\\.(png|jpe?g)$/i, '-sm.webp') : logo;
const iconSrc = size === 'lg' ? logo : (smallLogo ?? logo);`,
  ],
  [
    '    <img src={withBase(logo)} alt="" loading="lazy" decoding="async" />',
    `    <img
      src={withBase(iconSrc!)}
      alt=""
      loading="lazy"
      decoding="async"
      onerror={\`this.onerror=null;this.src='\${withBase(logo!)}'\`}
    />`,
  ],
]);

patch('src/layouts/BaseLayout.astro', [
  [
    `        document.addEventListener('astro:page-load', syncPromoChips);
        window.setInterval(syncPromoChips, 60000);`,
    `        document.addEventListener('astro:page-load', syncPromoChips);
        // 不再 60s 轮询：页面长期开着时不该一直占主线程，回到前台再判定一次就够
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden) syncPromoChips();
        });
        window.addEventListener('focus', syncPromoChips);`,
  ],
]);

patch('src/pages/airports/[slug].astro', [
  [
    `    document.addEventListener('astro:page-load', syncPromoState);
    window.setInterval(syncPromoState, 60000);`,
    `    document.addEventListener('astro:page-load', syncPromoState);
    // 不再 60s 轮询，改为回到前台时判定
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) syncPromoState();
    });
    window.addEventListener('focus', syncPromoState);`,
  ],
]);

console.log('OK');
