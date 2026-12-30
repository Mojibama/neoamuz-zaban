#!/usr/bin/env python3
"""Android launcher icons from the approved logo. Run: python3 scripts/make-icons.py [logo.webp]

The logo is only scaled and centred on a plain background, never redrawn. Needs Pillow.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SIZES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
BACKGROUND = (255, 255, 255, 255)


def icon(logo, size, scale):
    canvas = Image.new("RGBA", (size, size), BACKGROUND)
    mark = logo.copy()
    mark.thumbnail((round(size * scale),) * 2, Image.LANCZOS)
    canvas.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    return canvas


def cut(image, round_icon):
    big = image.width * 4
    mask = Image.new("L", (big, big), 0)
    draw = ImageDraw.Draw(mask)
    if round_icon:
        draw.ellipse((0, 0, big - 1, big - 1), fill=255)
    else:
        draw.rounded_rectangle((0, 0, big - 1, big - 1), radius=big // 5, fill=255)
    image.putalpha(mask.resize(image.size, Image.LANCZOS))
    return image


def main():
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "src/brand/logo.webp"
    logo = Image.open(source).convert("RGBA")
    out = ROOT / "mobile-icons"
    icon(logo, 1024, 0.8).convert("RGB").save(out / "icon-1024.png")
    for density, size in SIZES.items():
        folder = out / "res" / f"mipmap-{density}"
        folder.mkdir(parents=True, exist_ok=True)
        cut(icon(logo, size, 0.8), False).save(folder / "ic_launcher.png")
        cut(icon(logo, size, 0.68), True).save(folder / "ic_launcher_round.png")
    print("icons written from", source)


main()
