import io, time, urllib.request
from PIL import Image

ITEMS = [
    ('https://apexkey.top/assets/icon-512.png', 'public/images/airports/apex.png', 512),
    ('https://aka.doubaocdn.com/s/PqYdiTzXVQ', 'public/images/airports/apex-home.jpg', 1280),
    ('https://aka.doubaocdn.com/s/fGnvDuy52g', 'public/images/airports/apex-speed-1.jpg', 1280),
    ('https://aka.doubaocdn.com/s/V1LyhOjoVm', 'public/images/airports/apex-speed-2.jpg', 1280),
]

def grab(url):
    last = None
    for i in range(6):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read()
        except Exception as e:
            last = e
            print('retry', url, i, e)
            time.sleep(3)
    raise SystemExit('download failed: %s %s' % (url, last))

for url, dest, width in ITEMS:
    data = grab(url)
    im = Image.open(io.BytesIO(data))
    if dest.endswith('.png'):
        im = im.convert('RGBA')
        if im.size != (width, width):
            im = im.resize((width, width), Image.LANCZOS)
        im.save(dest)
    else:
        im = im.convert('RGB')
        w, h = im.size
        if w > width:
            im = im.resize((width, round(h * width / w)), Image.LANCZOS)
        im.save(dest, 'JPEG', quality=86, optimize=True, progressive=True)
    print('saved', dest, im.size)
