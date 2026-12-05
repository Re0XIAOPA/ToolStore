// 一次性补丁：给 .card 加 content-visibility（用完即删）
import fs from 'node:fs';
const p = 'src/styles/global.css';
let s = fs.readFileSync(p, 'utf8');
const a = '.card {\n  display: flex;\n  flex-direction: column;';
if (!s.includes(a)) throw new Error('anchor missing');
s = s.replace(a, `.card {
  display: flex;
  flex-direction: column;
  /* 长列表里屏幕外的卡片跳过布局/绘制，移动端滚动更稳，也少占合成内存 */
  content-visibility: auto;
  contain-intrinsic-size: auto 240px;`, 1);
fs.writeFileSync(p, s);
console.log('OK');
