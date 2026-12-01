import fs from 'node:fs';
const d = process.env.TEMP + '\\airport-logos';
const buf = fs.readFileSync(d + '\\phantom.ico');
const count = buf.readUInt16LE(4);
let best = null;
for (let i = 0; i < count; i++) {
  const off = 6 + i * 16;
  const w = buf[off] || 256, h = buf[off+1] || 256;
  const size = buf.readUInt32LE(off + 8);
  const dataOff = buf.readUInt32LE(off + 12);
  const data = buf.subarray(dataOff, dataOff + size);
  if (!best || w*h > best.w*best.h) best = { w, h, data };
  const sig = data.subarray(0,4).toString('hex');
  console.log(`entry ${i}: ${w}x${h} size=${size} sig=${sig}`);
}
if (best && best.data.subarray(0,4).toString('hex') === '89504e47') {
  fs.writeFileSync(d + '\\phantom-raw.png', best.data);
  console.log('extracted png ' + best.w + 'x' + best.h);
}
