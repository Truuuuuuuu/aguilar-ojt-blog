#!/usr/bin/env bash
# Generates display-sized copies of the photos in public/ (macOS `sips`).
# Originals stay untouched; copies go to public/thumbs/{sm,lg}/<same path>.jpg
#   sm = 640px long edge  -> small animated tiles (masonry, cards, dome)
#   lg = 1600px long edge -> large views (accordion, carousel)
# Re-run after adding new photos:  npm run thumbs
set -euo pipefail

if ! command -v sips >/dev/null 2>&1; then
  echo "make-thumbs: 'sips' not found (not macOS) — using the committed thumbs."
  exit 0
fi
cd "$(dirname "$0")/../public"

for src in weekly-images/*/* co-intern/* safadeco.jpeg; do
  case "$src" in *.png|*.PNG|*.jpg|*.jpeg|*.JPG|*.JPEG) ;; *) continue ;; esac
  base="${src%.*}"
  for pair in sm:640 lg:1600; do
    name="${pair%%:*}"; size="${pair##*:}"
    out="thumbs/$name/$base.jpg"
    [[ -f "$out" && "$out" -nt "$src" ]] && continue
    mkdir -p "$(dirname "$out")"
    sips -Z "$size" -s format jpeg -s formatOptions 85 "$src" --out "$out" >/dev/null
    echo "made $out"
  done
done
