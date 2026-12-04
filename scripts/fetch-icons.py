#!/usr/bin/env python3
"""把用户提供的品牌图裁成 512×512 PNG，放到 public/images/airports/。"""
import io
import sys
import urllib.request

from PIL import Image

ICONS = [
    ("falco", "https://aka.doubaocdn.com/s/bvucVMBceB"),      # 游隼云
    ("shenlong", "https://aka.doubaocdn.com/s/kiAYpzGX3T"),   # 神龙机场
    ("yiyuan", "https://aka.doubaocdn.com/s/W8yZAs1q0v"),     # 一元机场
]


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read()


def main() -> int:
    for slug, url in ICONS:
        raw = fetch(url)
        im = Image.open(io.BytesIO(raw)).convert("RGBA")
        w, h = im.size
        side = min(w, h)
        left = (w - side) // 2
        top = (h - side) // 2
        im = im.crop((left, top, left + side, top + side)).resize((512, 512), Image.LANCZOS)
        out = f"public/images/airports/{slug}.png"
        im.save(out, optimize=True)
        print(f"{out} {im.size} <- {url}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
