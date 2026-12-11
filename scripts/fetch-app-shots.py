#!/usr/bin/env python3
"""
拉 App Store 截图（iPhone / iPad / Apple TV），转成本地 webp，并写 src/data/appshots.json。

- 只处理 tools.ts 里带 apps.apple.com 链接的条目；
- 每台设备最多 6 张，宽度 480，webp q80；
- 图片放 public/images/shots/<slug>/<device>-<n>.webp，构建时不联网。

依赖：python3 + Pillow（pip install pillow）
用法：python3 scripts/fetch-app-shots.py
"""
import io
import json
import os
import re
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'src', 'data', 'tools.ts')
OUT_JSON = os.path.join(ROOT, 'src', 'data', 'appshots.json')
SHOT_DIR = os.path.join(ROOT, 'public', 'images', 'shots')
MAX_PER_DEVICE = 6
WIDTH = 480
UA = {'User-Agent': 'Mozilla/5.0 (ToolStore shot fetcher)'}


def slug_to_app_id() -> dict[str, str]:
    source = open(TOOLS, encoding='utf-8').read()
    mapping = {}
    for block in re.split(r'\n  defineTool\(|\n  \{\n', source):
        slug = re.search(r"slug: '([a-z0-9-]+)'", block)
        if not slug:
            continue
        app_id = re.search(r"apps\.apple\.com/[^'\"\s]*?/id(\d{6,})", block)
        if app_id:
            mapping[slug.group(1)] = app_id.group(1)
    return mapping


def lookup(ids: list[str], entity: str) -> dict[str, dict]:
    result = {}
    for i in range(0, len(ids), 10):
        query = ','.join(ids[i:i + 10])
        url = f'https://itunes.apple.com/lookup?id={query}&country=us&entity={entity}'
        with urllib.request.urlopen(url, timeout=40) as response:
            payload = json.load(response)
        for app in payload.get('results', []):
            result[str(app['trackId'])] = {
                'name': app.get('trackName', ''),
                'iphone': app.get('screenshotUrls') or [],
                'ipad': app.get('ipadScreenshotUrls') or [],
                'tv': app.get('appletvScreenshotUrls') or [],
            }
    return result


def bigger(url: str) -> str:
    """把 392x696bb.png 这类缩略图换成 520 宽的版本"""
    return re.sub(r'/\d+x\d+[a-z]{2}\.(png|jpg|jpeg)$', '/520x0w.png', url)


def download(url: str, dest: str) -> bool:
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as response:
            raw = response.read()
        image = Image.open(io.BytesIO(raw)).convert('RGB')
        width = min(WIDTH, image.width)
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
        image.save(dest, 'WEBP', quality=80, method=4)
        return True
    except Exception as error:  # noqa: BLE001
        print(f'  ! {url} {error}')
        return False


def main() -> None:
    mapping = slug_to_app_id()
    ids = sorted(set(mapping.values()))
    print(f'{len(mapping)} 个条目带 App Store 链接，{len(ids)} 个应用 id')

    data = lookup(ids, 'software')
    tv = lookup(ids, 'tvSoftware')
    for app_id, record in tv.items():
        if record['tv']:
            data.setdefault(app_id, {}).update({'tv': record['tv']})

    shots: dict[str, dict] = {}
    for slug, app_id in mapping.items():
        record = data.get(app_id)
        if not record:
            print(f'  - {slug}（{app_id}）商店没有返回，跳过')
            continue

        entry: dict[str, object] = {'slug': slug, 'name': record['name']}
        for device in ('iphone', 'ipad', 'tv'):
            files = []
            for index, url in enumerate(record.get(device, [])[:MAX_PER_DEVICE], 1):
                folder = os.path.join(SHOT_DIR, slug)
                os.makedirs(folder, exist_ok=True)
                path = os.path.join(folder, f'{device}-{index}.webp')
                rel = f'/images/shots/{slug}/{device}-{index}.webp'
                if os.path.exists(path) or download(bigger(url), path):
                    files.append(rel)
            if files:
                entry[device] = files
        if len(entry) > 2:
            shots[app_id] = entry

    with open(OUT_JSON, 'w', encoding='utf-8') as handle:
        json.dump(shots, handle, ensure_ascii=False, indent=2)
        handle.write('\n')

    total = sum(len(value) for record in shots.values() for key, value in record.items() if isinstance(value, list))
    print(f'完成：{len(shots)} 个应用，{total} 张截图 → {os.path.relpath(OUT_JSON, ROOT)}')


if __name__ == '__main__':
    main()
