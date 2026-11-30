import sharp from 'sharp';
import { readFile, writeFile, stat } from 'node:fs/promises';

const root = process.cwd();

const toPng = [
  'public/images/tools/FlClash.png',
  'public/images/tools/Hiddify.png',
  'public/images/tools/Karing.png',
  'public/images/tools/ClashMi.png',
  'public/images/tools/Shadowrocket.png',
  'public/images/tools/Surge5.png',
  'public/images/tools/Stash.png',
  'public/images/tools/V2Box.png',
];

const resize = [
  ['public/images/airports/CokeCloud.png', 512],
  ['public/images/software/X.png', 512],
  ['public/images/software/TikTok.png', 512],
  ['public/images/software/Netflix.png', 512],
  ['public/images/tools/ClashNyanpasu.png', 512],
];

for (const rel of toPng) {
  const p = `${root}/${rel}`;
  const before = (await stat(p)).size;
  const buf = await readFile(p);
  const meta = await sharp(buf).metadata();
  const out = await sharp(buf).png({ compressionLevel: 9, palette: true }).toBuffer();
  await writeFile(p, out);
  const after = (await stat(p)).size;
  console.log(`convert ${rel}: ${meta.format} ${meta.width}x${meta.height} ${(before / 1024).toFixed(1)}KB -> png ${(after / 1024).toFixed(1)}KB`);
}

for (const [rel, size] of resize) {
  const p = `${root}/${rel}`;
  const buf = await readFile(p);
  const meta = await sharp(buf).metadata();
  const out = await sharp(buf)
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(p, out);
  const m2 = await sharp(out).metadata();
  console.log(`resize ${rel}: ${meta.width}x${meta.height} -> ${m2.width}x${m2.height} ${(out.length / 1024).toFixed(1)}KB`);
}

const ico = 'D:/TXX/Documents/Github doc/ToolStore/.astro/_favicons/ronancat.ico';
const outRonan = await sharp(ico).resize(256, 256, { fit: 'inside' }).png({ compressionLevel: 9 }).toBuffer();
await writeFile(`${root}/public/images/airports/ronancat.png`, outRonan);
console.log(`ronancat -> ${(outRonan.length / 1024).toFixed(1)}KB`);
