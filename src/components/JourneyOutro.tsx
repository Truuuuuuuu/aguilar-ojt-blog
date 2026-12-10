import { motion, useReducedMotion, type Variants } from "motion/react"

import CountUp from "@/components/CountUp"

type JourneyOutroProps = {
  weeks: number
  hours: number
  onBackToStart: () => void
  onExplore?: (tab: string) => void
}

const HEADLINE = "Thank you for walking this journey with me."

/**
 * Closing section shown after the last week. Animates once as it scrolls
 * into view: eyebrow fades in, the headline builds word by word, a rule
 * draws across, then the stats, note and buttons follow.
 */
const JourneyOutro = ({
  weeks,
  hours,
  onBackToStart,
  onExplore,
}: JourneyOutroProps) => {
  const reduce = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
  }
  const word: Variants = {
    hidden: reduce
      ? { opacity: 0 }
      : { opacity: 0, y: "0.6em", filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }
  const fadeUp = (delay: number): Variants => ({
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    },
  })

  const inView = {
    initial: "hidden",
    whileInView: "show",
    viewport: { once: true, amount: 0.4 },
  } as const

  return (
    <section
      aria-labelledby="journey-outro-title"
      className="flex min-h-[80svh] flex-col items-center justify-center px-5 py-24 text-center"
    >
      <motion.p
        {...inView}
        variants={fadeUp(0)}
        className="mb-6 text-[11px] tracking-[0.3em] text-muted-foreground uppercase"
      >
        End of the journey
      </motion.p>

      <motion.h2
        id="journey-outro-title"
        {...inView}
        variants={container}
        className="max-w-2xl text-3xl leading-tight font-semibold text-balance md:text-5xl"
      >
        {HEADLINE.split(" ").map((w, i) => (
          <motion.span
            key={i}
            variants={word}
            className="mr-[0.25em] inline-block last:mr-0"
          >
            {w}
          </motion.span>
        ))}
      </motion.h2>

      <motion.div
        {...inView}
        variants={{
          hidden: { scaleX: 0 },
          show: {
            scaleX: 1,
            transition: { duration: 0.9, delay: 0.6, ease: [0.65, 0, 0.35, 1] },
          },
        }}
        className="my-10 h-px w-40 origin-center bg-foreground/40"
      />

      <motion.div
        {...inView}
        variants={fadeUp(0.8)}
        className="flex items-baseline gap-8 text-muted-foreground"
      >
        <span>
          <CountUp
            to={weeks}
            duration={1.5}
            className="mr-2 text-3xl text-foreground"
          />
          weeks
        </span>
        <span>
          <CountUp
            to={hours}
            duration={1.5}
            separator=","
            className="mr-2 text-3xl text-foreground"
          />
          hours
        </span>
      </motion.div>

      <motion.p
        {...inView}
        variants={fadeUp(1)}
        className="mt-10 max-w-xl leading-relaxed font-light text-muted-foreground"
      >
        Every task, mistake, and small win along the way shaped who I am
        becoming. Thank you for reading along, and a heartfelt thanks to the IT
        Department of SAFADECO for the guidance, patience, and trust.
      </motion.p>

      <motion.p {...inView} variants={fadeUp(1.2)} className="mt-6 text-sm">
        — Truuuu
      </motion.p>

      <motion.div
        {...inView}
        variants={fadeUp(1.4)}
        className="mt-12 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          type="button"
          onClick={onBackToStart}
          className="cursor-pointer rounded-full border px-5 py-2 text-xs tracking-widest uppercase transition-colors hover:bg-muted"
        >
          ↑ Back to week 01
        </button>
        {onExplore && (
          <button
            type="button"
            onClick={() => onExplore("profile")}
            className="cursor-pointer rounded-full bg-foreground px-5 py-2 text-xs tracking-widest text-background uppercase transition-opacity hover:opacity-80"
          >
            Get to know me ↗
          </button>
        )}
      </motion.div>
    </section>
  )
}

export default JourneyOutro
