import { useEffect, useRef, useState, type RefObject } from "react"

import { cn } from "@/lib/utils"

type WeekProgressProps = {
  weeks: { id: number; title: string }[]
  /** One element per week, in the same order as `weeks`. */
  sectionRefs: RefObject<(HTMLElement | null)[]>
  className?: string
}

// Circle size comes from the --node CSS variable (smaller on phones); circles
// are spread evenly over whatever height the rail is given.
// A section counts as "being read" once its top passes this point of the viewport.
const ANCHOR = 0.4

/**
 * Vertical week rail: circles joined by a line that fills as you scroll.
 * Inside a week, the fill grows toward the next circle in step with how far
 * through that week's section you are.
 */
const WeekProgress = ({ weeks, sectionRefs, className }: WeekProgressProps) => {
  const fillRef = useRef<HTMLDivElement>(null)
  const [reached, setReached] = useState(-1) // last week index whose section has started
  const segments = Math.max(1, weeks.length - 1)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const anchor = window.innerHeight * ANCHOR
      const sections = sectionRefs.current ?? []
      let progress = -1 // e.g. 2.5 = halfway through the 3rd week

      sections.forEach((el, i) => {
        if (!el) return
        const { top, height } = el.getBoundingClientRect()
        if (top <= anchor) {
          progress = i + Math.min(1, (anchor - top) / Math.max(1, height))
        }
      })

      const fill = Math.max(0, Math.min(segments, progress))
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${fill / segments})`
      }
      setReached(
        progress < 0 ? -1 : Math.min(weeks.length - 1, Math.floor(progress))
      )
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [sectionRefs, segments, weeks.length])

  const goTo = (i: number) => {
    sectionRefs.current?.[i]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <nav
      aria-label="Weeks"
      className={cn("flex flex-col [--node:22px] lg:[--node:28px]", className)}
    >
      <p className="mb-3 text-center text-[8px] tracking-widest text-muted-foreground uppercase lg:text-[10px]">
        Week
      </p>
      <div className="relative min-h-0 flex-1">
        {/* track + fill, running between the first and last circle centers */}
        <div className="absolute top-[calc(var(--node)/2)] bottom-[calc(var(--node)/2)] left-1/2 w-0.5 -translate-x-1/2 bg-border">
          <div
            ref={fillRef}
            className="h-full w-full origin-top bg-foreground"
            style={{ transform: "scaleY(0)" }}
          />
        </div>

        {weeks.map((week, i) => {
          const done = i <= reached
          const current = i === reached
          return (
            <button
              key={week.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Week ${week.id}: ${week.title}`}
              aria-current={current ? "step" : undefined}
              title={week.title}
              className={cn(
                "absolute left-1/2 flex size-(--node) -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border text-[9px] tabular-nums transition-[background-color,color,border-color,box-shadow,scale] duration-300 lg:text-[11px]",
                done
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground",
                current && "scale-110 ring-4 ring-foreground/15"
              )}
              // evenly spaced from the top to the bottom of the rail
              style={{
                top: `calc((100% - var(--node)) * ${i / segments})`,
              }}
            >
              {String(week.id).padStart(2, "0")}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default WeekProgress
