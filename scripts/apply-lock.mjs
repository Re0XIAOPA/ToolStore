// 一次性补丁：预览时锁住页面滚动 + 反馈提示文案（用完删除）
import fs from 'node:fs';
const read = (f) => fs.readFileSync(f, 'utf8');
const write = (f, s) => fs.writeFileSync(f, s);

// ---------- ImageZoom.astro ----------
let a = read('src/components/ImageZoom.astro');
const before = a;

const lockBlock = `    /**
     * 预览期间锁住背后页面：
     * 部分移动端/内置浏览器的 WebView 会把 position: fixed 的层当作文档流里的绝对定位，
     * 滚轮一滚预览就跟着页面跑。锁住 body 滚动后，无论 fixed 是否生效，预览都停在原地。
     * 只关滚动、不动布局，关掉时按原滚动位置还原。
     */
    let lockedY = 0;
    let locked = false;
    const lockScroll = () => {
      if (locked) return;
      locked = true;
      lockedY = window.scrollY || window.pageYOffset || 0;
      // 只关滚动，不动布局：不用 position: fixed，关闭后滚动位置天然不跳
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    };
    const unlockScroll = () => {
      if (!locked) return;
      locked = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      if (Math.abs((window.scrollY || 0) - lockedY) > 1) window.scrollTo(0, lockedY);
    };

`;
const applyAnchor = '    const apply = () => {';
if (!a.includes(applyAnchor)) throw new Error('apply anchor');
a = a.replace(applyAnchor, lockBlock + applyAnchor, 1);

const revealAnchor = '      const rect = opener ? opener.getBoundingClientRect() : null;';
if (!a.includes(revealAnchor)) throw new Error('reveal anchor');
a = a.replace(revealAnchor, revealAnchor + '\n      // 先量缩略图位置，再锁滚动，动画起点才不会偏\n      lockScroll();', 1);

const videoCloseAnchor = `        videoMode = false;
        layer.classList.remove(OPEN);
        layer.setAttribute('aria-hidden', 'true');
        return;`;
if (!a.includes(videoCloseAnchor)) throw new Error('video close anchor');
a = a.replace(videoCloseAnchor, `        videoMode = false;
        layer.classList.remove(OPEN);
        layer.setAttribute('aria-hidden', 'true');
        unlockScroll();
        return;`, 1);

const closeEndAnchor = `          opener = null;
        });`;
if (!a.includes(closeEndAnchor)) throw new Error('close end anchor');
a = a.replace(closeEndAnchor, `          opener = null;
          unlockScroll();
        });`, 1);

const swapAnchor = "    document.addEventListener('astro:before-swap', () => close());";
if (!a.includes(swapAnchor)) throw new Error('swap anchor');
a = a.replace(swapAnchor, `    document.addEventListener('astro:before-swap', () => {
      close();
      unlockScroll();
    });`, 1);

const videoOpenAnchor = `      videoMode = true;
      zoomImg.style.display = 'none';`;
if (!a.includes(videoOpenAnchor)) throw new Error('video open anchor');
a = a.replace(videoOpenAnchor, `      videoMode = true;
      lockScroll();
      zoomImg.style.display = 'none';`, 1);

if (a === before) throw new Error('ImageZoom unchanged');
write('src/components/ImageZoom.astro', a);

// ---------- [slug].astro ----------
let p = read('src/pages/airports/[slug].astro');
const pBefore = p;
const oldNote = '发现信息有误？点「反馈」提交，表单托管在 Google，国内网络可能打不开。';
const newNote = '发现信息有误？点击「反馈」提交 Google 表单，来帮助我们完善信息。';
if (!p.includes(oldNote)) throw new Error('note anchor');
p = p.replace(oldNote, newNote);
const oldTitle = '信息有误或已失效？点这里提交反馈。表单托管在 Google，海外网络更稳定。';
const newTitle = '信息有误或已失效？点这里提交 Google 表单反馈。';
if (!p.includes(oldTitle)) throw new Error('title anchor');
p = p.replace(oldTitle, newTitle);
if (p === pBefore) throw new Error('slug unchanged');
write('src/pages/airports/[slug].astro', p);

console.log('OK');
