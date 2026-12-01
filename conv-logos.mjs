import sharp from 'sharp';
import path from 'node:path';
const d = process.env.TEMP + '\\airport-logos';
await sharp(path.join(d,'novonet.svg')).resize(256,256).png().toFile(path.join(d,'novonet-256.png'));
await sharp(path.join(d,'hyw.png')).resize(256,256,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile(path.join(d,'hyw-256.png'));
await sharp(path.join(d,'phantom-touch.png')).resize(256,256,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile(path.join(d,'phantom-256.png'));
console.log('ok');
