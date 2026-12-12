/**
 * 动态图标播放器（useAnimations / Lottie，MIT）。
 *
 * 设计取舍：
 * - 页面默认只渲染库里的静态 SVG（同款同风格，不闪、不占 JS）；
 * - 有鼠标的设备第一次悬停/聚焦图标时才下载 lottie_light 播放器，之后复用；
 * - 标了 data-anim-eager 的图标（热门角标）进入视口就自播，用来提示「热门」；
 * - 系统开了「减少动态效果」就完全不动，静态帧常驻。
 */
type AnimMap = Map<HTMLElement, any>;
type IconWindow = Window & {
  __toolstoreAnimIconsBound?: boolean;
  __toolstoreLottie?: Promise<any>;
};

const win = window as IconWindow;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let player: Promise<any> | null = null;
const anims: AnimMap = new Map();
/** 同一份动画数据只下载一次：列表里多个「热门」图标共用一个 JSON */
const dataCache = new Map<string, Promise<any>>();

function loadPlayer() {
  if (!player) {
    player = import('lottie-web/build/player/lottie_light').then((mod: any) => mod.default ?? mod);
  }
  return player;
}

/** 拉一份动画数据；部署刚发布时文件名可能还没铺开，失败就隔 1.2s 再试一次 */
async function fetchAnimData(src: string): Promise<any> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetch(src, { cache: 'force-cache' });
      if (res.ok) return await res.json();
    } catch {
      // 网络抖动，交给下一轮重试
    }
    if (attempt === 0) await new Promise((resolve) => window.setTimeout(resolve, 1200));
  }
  return null;
}

/** 把静态 SVG 换成同款 Lottie 动画，同一个元素只换一次 */
async function mount(el: HTMLElement): Promise<any> {
  if (anims.has(el)) return anims.get(el);
  const src = el.dataset.anim;
  if (!src) return null;

  const [lottie, data] = await Promise.all([
    loadPlayer(),
    (dataCache.get(src) ??
      (dataCache.set(
        src,
        fetchAnimData(src)
      ),
      dataCache.get(src)!)),
  ]);
  if (!data) return null;

  const stage = document.createElement('span');
  stage.className = 'anim-icon__stage';
  el.replaceChildren(stage);
  el.classList.add('is-anim');

  const anim = lottie.loadAnimation({
    container: stage,
    renderer: 'svg',
    loop: el.dataset.animMode === 'loop',
    autoplay: false,
    animationData: data,
  });
  const speed = Number(el.dataset.animSpeed);
  if (Number.isFinite(speed) && speed > 0) anim.setSpeed(speed);
  // 部分动画源尾部有一两帧空帧，播完固定停在最后一帧，保证图标是完整的
  anim.addEventListener('complete', () => {
    if (el.dataset.animMode === 'loop') return;
    anim.goToAndStop(anim.totalFrames - 1, true);
  });
  anims.set(el, anim);
  return anim;
}

async function play(el: HTMLElement) {
  try {
    const anim = await mount(el);
    if (!anim) return;
    // 正在播的时候不要重置：鼠标在图标内部划过子元素会反复触发 mouseover，
    // 每次都 goToAndPlay(0) 就会一直卡在开头几帧，看起来像「播不完」。
    if (!anim.isPaused && anim.currentFrame > 0) return;
    anim.setDirection(1);
    anim.goToAndPlay(0, true);
  } catch {
    /* 播放失败就保持静态帧，不打断页面 */
  }
}

function bind() {
  if (!win.__toolstoreAnimIconsBound) {
    win.__toolstoreAnimIconsBound = true;
    bindGlobal();
  }
  // 每次换页都重新扫一遍：ClientRouter 换 DOM 后，新页面里的自播图标要重新观察
  scanEager();
}

/** 事件监听只挂一次（document 上不随换页失效） */
function bindGlobal() {
  // 悬停 / 键盘聚焦：桌面端即时播放
  document.addEventListener(
    'mouseover',
    (event) => {
      if (!canHover) return;
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.<HTMLElement>('[data-anim]:not([data-anim-eager])');
      if (!el) return;
      // 从图标里的某条路径移到另一条路径也会冒泡出 mouseover，这种不算「重新进入」
      const from = event.relatedTarget as Node | null;
      if (from && el.contains(from)) return;
      play(el);
    },
    { passive: true }
  );
  document.addEventListener(
    'focusin',
    (event) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.<HTMLElement>('[data-anim]:not([data-anim-eager])');
      if (el) play(el);
    },
    { passive: true }
  );

}

/** 热门角标这类「自播」图标：进视口才播，避免首屏一次性把播放器和 JSON 全拉下来 */
function scanEager() {
  const eager = document.querySelectorAll<HTMLElement>('[data-anim][data-anim-eager]');
  if (!eager.length) return;
  if (!('IntersectionObserver' in window)) {
    eager.forEach((el) => play(el));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target as HTMLElement);
        play(entry.target as HTMLElement);
      });
    },
    { rootMargin: '120px' }
  );
  eager.forEach((el) => io.observe(el));
}

/** 供其它脚本驱动：菜单开合、状态切换这类不是 hover 的动画 */
async function setState(el: HTMLElement, on: boolean) {
  try {
    const mounted = anims.has(el);
    const anim = await mount(el);
    if (!anim) return;
    // 第一次挂载且当前是「关」态：只停在首帧，不要当着用户的面反向播一遍
    if (!mounted && !on) {
      anim.goToAndStop(0, true);
      return;
    }
    if (reduceMotion) {
      anim.goToAndStop(on ? anim.totalFrames - 1 : 0, true);
      return;
    }
    if (on) {
      anim.setDirection(1);
      anim.goToAndPlay(0, true);
    } else {
      anim.setDirection(-1);
      anim.play();
    }
  } catch {
    /* 忽略 */
  }
}

(win as any).__toolstoreAnim = { play, setState };

if (!reduceMotion) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind, { once: true });
  } else {
    bind();
  }
  // 站内跳转换页后重新挂一遍（事件在 document 上，重复绑定由标记挡住）
  document.addEventListener('astro:page-load', bind);
}
