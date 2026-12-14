#!/usr/bin/env bash
# Generates display-sized WebP copies of the photos in public/ — see
# make-thumbs.py. Originals stay untouched; copies go to
# public/thumbs/{sm,lg}/<same path>.webp
# Re-run after adding new photos:  npm run thumbs
set -euo pipefail

# On machines without Python + Pillow (e.g. the Vercel build), use the
# committed thumbs instead of failing the build.
if ! command -v python3 >/dev/null 2>&1 || ! python3 -c "import PIL" >/dev/null 2>&1; then
  echo "make-thumbs: python3 + Pillow not found — using the committed thumbs."
  exit 0
fi
exec python3 "$(dirname "$0")/make-thumbs.py"
