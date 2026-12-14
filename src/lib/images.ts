/**
 * Maps an original photo path in /public to its resized WebP copy generated
 * by `npm run thumbs` (scripts/make-thumbs.py).
 *   "sm" (640px)  — small / animated tiles
 *   "lg" (1200px) — large views
 */
export function thumb(src: string, size: "sm" | "lg" = "sm"): string {
  const path = src.startsWith("/") ? src : `/${src}`
  return `/thumbs/${size}${path.replace(/\.[^./]+$/, ".webp")}`
}
