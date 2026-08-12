#!/usr/bin/env python3
"""Convert HEIC paintings photos to enhanced web-ready JPEGs."""
import os
import subprocess
from PIL import Image, ImageOps, ImageEnhance

DOWNLOADS = os.path.expanduser("~/Downloads")
BASE = os.path.dirname(__file__)
ORIGINALS = os.path.join(BASE, "originals")
PROCESSED = os.path.join(BASE, "processed")
WEB = os.path.join(BASE, "web")

# (source stem in Downloads, output slug)
FILES = [
    ("IMG_1276", "01-zelenyi-chelovek"),
    ("IMG_1281", "02-sushchestvo"),
    ("IMG_1282", "03-buket-v-korzine"),
    ("IMG_1283", "04-temnyi-sad"),
    ("IMG_1295", "05-vzryv-cveta"),
    ("IMG_6629", "06-kuvshin-v-tumane"),
    ("IMG_6630", "07-profil-v-zelenom"),
    ("IMG_6631", "08-portret-v-ogne"),
    ("IMG_6632", "09-blednyi-natyurmort"),
    ("IMG_6633", "10-figury-na-trave"),
    ("IMG_6634", "11-sushchestvo-v-cvete"),
    ("IMG_6635", "12-derevo-i-zver"),
    ("IMG_6636", "13-proyavlenie"),
    ("IMG_6637", "14-krasnaya-vspyshka"),
    ("IMG_6639", "15-blednye-krugi"),
    ("IMG_6641", "16-bagrovyi-holst"),
    ("IMG_6642", "17-nochnaya-derevnya"),
    ("IMG_6644", "18-progulka"),
    ("IMG_6645", "19-masterskaya"),
    ("IMG_6646", "20-arka-na-zakate"),
    ("IMG_6649", "21-hranitel"),
    ("IMG_6654", "22-zheltyi-krai"),
]


def find_source(stem):
    for ext in (".HEIC", ".heic"):
        p = os.path.join(DOWNLOADS, stem + ext)
        if os.path.exists(p):
            return p
    raise FileNotFoundError(stem)


def heic_to_jpg(src, dst):
    subprocess.run(
        ["sips", "-s", "format", "jpeg", src, "--out", dst],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def enhance(im):
    im = ImageOps.exif_transpose(im)
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageEnhance.Color(im).enhance(1.12)
    im = ImageEnhance.Contrast(im).enhance(1.08)
    im = ImageEnhance.Sharpness(im).enhance(1.15)
    return im


def main():
    for stem, slug in FILES:
        src = find_source(stem)
        orig_jpg = os.path.join(ORIGINALS, f"{slug}.jpg")
        heic_to_jpg(src, orig_jpg)

        im = Image.open(orig_jpg)
        im = enhance(im)

        proc_path = os.path.join(PROCESSED, f"{slug}.jpg")
        im.save(proc_path, quality=95)

        web_im = im.copy()
        web_im.thumbnail((1800, 1800), Image.LANCZOS)
        web_path = os.path.join(WEB, f"{slug}.jpg")
        web_im.save(web_path, quality=85, optimize=True)

        thumb_im = im.copy()
        thumb_im.thumbnail((700, 700), Image.LANCZOS)
        thumb_path = os.path.join(WEB, f"{slug}-thumb.jpg")
        thumb_im.save(thumb_path, quality=82, optimize=True)

        print(f"{stem} -> {slug}  ({web_im.width}x{web_im.height})")


if __name__ == "__main__":
    main()
