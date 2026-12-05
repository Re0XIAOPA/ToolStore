"""扫描 src/data 里所有 logo 引用，为 png/jpg 生成 192px 的 WebP 小图（-sm.webp）。"""
from PIL import Image
import re, glob, os

logos = set()
for f in glob.glob('src/data/**/*.ts', recursive=True):
    logos.update(re.findall(r"logo:\s*'([^']+)'", open(f, encoding='utf-8').read()))

before = after = 0
n = 0
for path in sorted(logos):
    src = 'public' + path
    if not os.path.exists(src) or not re.search(r'\.(png|jpe?g)$', src, re.I):
        continue
    im = Image.open(src).convert('RGBA')
    w, h = im.size
    s = min(1, 192 / max(w, h))
    if s < 1:
        im = im.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
    out = os.path.splitext(src)[0] + '-sm.webp'
    im.save(out, 'WEBP', quality=82, method=6)
    before += os.path.getsize(src)
    after += os.path.getsize(out)
    n += 1
print(f'generated {n} small icons: {round(before/1024)}KB -> {round(after/1024)}KB')
