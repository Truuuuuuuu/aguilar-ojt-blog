import { useEffect, useRef, useState, type ReactNode } from "react"

interface LazyMountProps {
  children: ReactNode
  className?: string
  /** How far outside the viewport to start mounting (CSS margin syntax). */
  rootMargin?: string
}

/**
 * Renders its children only once the wrapper comes near the viewport, then
 * keeps them mounted. Heavy galleries stay out of the initial page load, and a
 * wrapper inside a `display: none` parent (e.g. a mobile-only section on
 * desktop) never intersects, so its children are never mounted at all.
 */
export default function LazyMount({
  children,
  className,
  rootMargin = "400px 0px",
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin, visible])

  return (
    <div ref={ref} className={className}>
      {visible ? children : null}
    </div>
  )
}
