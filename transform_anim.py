"""把已下载的 useAnimations 静态帧 SVG（.anim-tmp/）清洗后放到 src/components/anim/。

1. 描边改 currentColor，跟文字色走；
2. clipPath id 加图标名后缀，避免同页多个内联 SVG 抢 id；
3. 去掉固定宽高，交给 CSS。
"""
import glob
import io
import os
import re

os.makedirs('src/components/anim', exist_ok=True)

for path in glob.glob('.anim-tmp/*.svg'):
    name = os.path.basename(path)[:-4]
    s = io.open(path, encoding='utf-8', errors='ignore').read()
    if '<svg' not in s or 'Page not found' in s:
        print('skip', name)
        continue
    s = s.replace('stroke="rgb(0,0,0)"', 'stroke="currentColor"')
    s = s.replace('fill="rgb(0,0,0)"', 'fill="currentColor"')
    s = re.sub(r'id="(__lottie_element_[0-9]+)"', 'id="a_%s"' % name, s)
    s = re.sub(r'url\(#__lottie_element_[0-9]+\)', 'url(#a_%s)' % name, s)
    s = re.sub(r'\s+(width|height)="[0-9.]+"', '', s, count=2)
    s = s.replace('style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px);"', '')
    io.open('src/components/anim/%s.svg' % name, 'w', encoding='utf-8').write(s.strip())
    print('ok', name)
print('done')
