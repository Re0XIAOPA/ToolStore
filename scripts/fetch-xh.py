import io, time, urllib.request
from PIL import Image

URL = 'https://dl.xinghuajichang.com/images/logo.png'

def grab():
    last = None
    for i in range(5):
        try:
            req = urllib.request.Request(URL, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except Exception as e:
            last = e
            print('retry', i, e)
            time.sleep(3)
    raise SystemExit('download failed: %s' % last)

data = grab()
im = Image.open(io.BytesIO(data)).convert('RGBA')
w, h = im.size
side = min(w, h)
left, top = (w - side) // 2, (h - side) // 2
im = im.crop((left, top, left + side, top + side)).resize((512, 512), Image.LANCZOS)
im.save('public/images/airports/xinghuayun.png')
print('saved', im.size)
