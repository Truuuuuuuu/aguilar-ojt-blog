import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

// 8x8 Bayer matrix for ordered dithering (values 0..63)
const BAYER_8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

type DitheredImageProps = {
  src: string
  alt: string
  /** Rendered size in CSS px (square). */
  size?: number
  /** Size of one dither dot in CSS px. */
  dot?: number
  /** Brightness boost before dithering (1 = none). Lifts mid-tones so faces stay readable. */
  exposure?: number
  /** Contrast around mid-grey before dithering (1 = none). */
  contrast?: number
  /** Crop zoom: 1 = whole square, 1.3 = crop in 30% tighter. */
  zoom?: number
  /** Crop focus point, 0..1 on each axis (0.5 = center). */
  focusX?: number
  focusY?: number
  className?: string
}

/** Tracks the `.dark` class that theme-provider puts on <html>. */
function useIsDark() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  )
  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() =>
      setIsDark(root.classList.contains("dark"))
    )
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])
  return isDark
}

/**
 * Renders a photo as a 1-bit ordered-dither (halftone-like) image on a canvas.
 * Light theme: black dots for the dark tones. Dark theme: white dots for the
 * light tones, so the photo stays a positive instead of becoming a negative.
 * Transparent areas of the source (e.g. a cut-out PNG) are left empty.
 */
const DitheredImage = ({
  src,
  alt,
  size = 288,
  dot = 1,
  exposure = 1.05,
  contrast = 1.25,
  zoom = 1,
  focusX = 0.5,
  focusY = 0.5,
  className,
}: DitheredImageProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDark = useIsDark()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false

    const img = new Image()
    img.src = src
    img.onload = () => {
      if (cancelled) return
      const dpr = window.devicePixelRatio || 1
      // Integer device pixels per dot keeps the dots crisp (no uneven scaling).
      const devicePerDot = Math.max(1, Math.round(dot * dpr))
      const cells = Math.round((size * dpr) / devicePerDot)

      // Downsample the photo (cover-cropped to a square) into the dot grid.
      const work = document.createElement("canvas")
      work.width = cells
      work.height = cells
      const wctx = work.getContext("2d", { willReadFrequently: true })
      if (!wctx) return
      const side = Math.min(img.naturalWidth, img.naturalHeight) / zoom
      const sx = (img.naturalWidth - side) * focusX
      const sy = (img.naturalHeight - side) * focusY
      wctx.imageSmoothingQuality = "high"
      wctx.drawImage(img, sx, sy, side, side, 0, 0, cells, cells)

      const data = wctx.getImageData(0, 0, cells, cells)
      const px = data.data
      for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
          const i = (y * cells + x) * 4
          const lum =
            (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255
          const adjusted = (lum * exposure - 0.5) * contrast + 0.5
          const threshold = (BAYER_8[y % 8][x % 8] + 0.5) / 64
          const inside = px[i + 3] >= 128 // outside the cut-out stays empty
          const ink = isDark ? adjusted > threshold : adjusted < threshold
          px[i] = px[i + 1] = px[i + 2] = isDark ? 255 : 0
          px[i + 3] = inside && ink ? 255 : 0
        }
      }
      wctx.putImageData(data, 0, 0)

      // Scale the dot grid up with nearest-neighbour so each dot stays square.
      canvas.width = cells * devicePerDot
      canvas.height = cells * devicePerDot
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.imageSmoothingEnabled = false
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(work, 0, 0, canvas.width, canvas.height)
      // stop the skeleton shimmer (see the `skeleton` utility in index.css)
      canvas.setAttribute("data-loaded", "")
    }

    return () => {
      cancelled = true
    }
  }, [src, size, dot, exposure, contrast, zoom, focusX, focusY, isDark])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={cn("block skeleton select-none", className)}
      style={{ width: size, height: size }}
    />
  )
}

export default DitheredImage
