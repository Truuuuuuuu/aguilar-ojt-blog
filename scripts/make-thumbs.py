"""Generate display-sized WebP copies of the photos in public/.

Originals stay untouched; copies go to public/thumbs/{sm,lg}/<same path>.webp
  sm = 640px long edge  -> small / animated tiles (masonry, dome, cards)
  lg = 1200px long edge -> large views (weekly accordion, safadeco)

Run via `npm run thumbs`. Only (re)builds copies that are missing or older
than their original. Needs Pillow (`pip install pillow`).
"""

from pathlib import Path
import sys

from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parent.parent / "public"
SOURCES = ["weekly-images/*/*", "co-intern/*", "safadeco.jpeg"]
SIZES = {"sm": 640, "lg": 1200}
QUALITY = 75
EXTS = {".png", ".jpg", ".jpeg"}


def main() -> None:
    made = 0
    for pattern in SOURCES:
        for src in sorted(PUBLIC.glob(pattern)):
            if src.suffix.lower() not in EXTS:
                continue
            rel = src.relative_to(PUBLIC).with_suffix(".webp")
            for name, size in SIZES.items():
                out = PUBLIC / "thumbs" / name / rel
                if out.exists() and out.stat().st_mtime >= src.stat().st_mtime:
                    continue
                out.parent.mkdir(parents=True, exist_ok=True)
                with Image.open(src) as im:
                    # Phone photos store rotation in EXIF; bake it in.
                    im = ImageOps.exif_transpose(im)
                    im.thumbnail((size, size), Image.LANCZOS)
                    im.convert("RGB").save(out, "WEBP", quality=QUALITY, method=6)
                print(f"made thumbs/{name}/{rel}")
                made += 1
    if made == 0:
        print("make-thumbs: all thumbs up to date")


if __name__ == "__main__":
    sys.exit(main())
