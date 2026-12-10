import { useState, type ReactNode } from "react"
import {
  Briefcase,
  Building2,
  Code,
  Hammer,
  Lightbulb,
  Palette,
  Sparkles,
} from "lucide-react"

import DitheredImage from "@/components/DitheredImage"
import { profile } from "@/data/profile"
import weeklyBlogs from "@/data/weekly"

interface ProfileProps {
  onExplore?: (tab: string) => void
}

/* ---------- small building blocks ---------- */

const Chip = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <span className="mx-0.5 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-px align-baseline font-medium whitespace-nowrap text-foreground [&_svg]:size-3.5">
    {icon}
    {children}
  </span>
)

const SectionHeader = ({
  index,
  title,
  action,
}: {
  index: string
  title: string
  action?: ReactNode
}) => (
  <div className="mb-6 flex items-baseline justify-between">
    <h2 className="text-base text-muted-foreground">
      {index} — {title}
    </h2>
    {action}
  </div>
)

const ArrowLink = ({
  children,
  onClick,
  href,
}: {
  children: ReactNode
  onClick?: () => void
  href?: string
}) => {
  const cls =
    "cursor-pointer text-[11px] tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
  return href ? (
    <a href={href} className={cls}>
      {children} →
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children} →
    </button>
  )
}

/* ---------- page ---------- */

const Profile = ({ onExplore }: ProfileProps) => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-16">
      {/* Intro */}
      <section className="grid items-center gap-10 md:grid-cols-[288px_1fr]">
        <DitheredImage
          src={profile.photo}
          alt={profile.name}
          zoom={1.15}
          focusX={0.45}
          focusY={0.2}
          className="mx-auto md:mx-0"
        />

        <div>
          <h1 className="mb-5 text-4xl tracking-tight md:text-[2.6rem]">
            {profile.name}
          </h1>
          <div className="space-y-4 text-[15px] leading-8 text-muted-foreground">
            <p>
              I'm an aspiring <Chip icon={<Code />}>IT professional</Chip>{" "}
              currently doing my <Chip icon={<Briefcase />}>OJT</Chip> at{" "}
              <Chip icon={<Building2 />}>SAFADECO</Chip>. I'm interested in
              technology, <Chip icon={<Palette />}>creative projects</Chip>, and
              learning new things.
            </p>
            <p>
              I enjoy <Chip icon={<Lightbulb />}>exploring ideas</Chip>,{" "}
              <Chip icon={<Hammer />}>building</Chip> digital experiences, and
              finding <Chip icon={<Sparkles />}>inspiration</Chip> along the
              way.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials + stats */}
      <section className="mt-12 border-t">
        <div className="grid grid-cols-1 divide-y border-b sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.credentials.map((c) => (
            <div key={c.title} className="px-4 py-4 first:pl-0">
              <p className="text-sm font-medium">{c.title}</p>
              <p className="text-[11px] tracking-widest text-muted-foreground uppercase">
                {c.caption}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 divide-x">
          {profile.stats.map((s) => (
            <div key={s.label} className="px-4 py-6 first:pl-0">
              <p className="text-2xl">
                {s.value}
                <span className="ml-1 align-top text-xs text-muted-foreground">
                  ↗
                </span>
              </p>
              <p className="mt-1 text-[11px] tracking-widest text-muted-foreground uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 — journey */}
      <section className="mt-24">
        <SectionHeader
          index="01"
          title="journey"
          action={
            onExplore && (
              <ArrowLink onClick={() => onExplore("weekly")}>
                All weeks
              </ArrowLink>
            )
          }
        />
        <ul className="border-t">
          {weeklyBlogs.map((week) => (
            <li key={week.id} className="border-b">
              <button
                type="button"
                onClick={() => onExplore?.("weekly")}
                className="group block w-full cursor-pointer py-4 text-left"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium transition-colors group-hover:text-muted-foreground">
                    {week.title}
                  </h3>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    Week {String(week.id).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {week.description.trim().replace(/\s+/g, " ")}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* 02 — experience + stack */}
      <section className="mt-24">
        <SectionHeader index="02" title="experience" />
        <ul className="border-t">
          {profile.experience.map((e) => (
            <li
              key={e.role + e.year}
              className="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 border-b py-3 sm:grid-cols-[6rem_1fr_auto]"
            >
              <span className="text-[11px] text-muted-foreground">
                {e.year}
              </span>
              <span className="font-medium">{e.role}</span>
              <span className="col-start-2 text-sm text-muted-foreground sm:col-start-auto">
                {e.org}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-8 mb-4 text-[11px] tracking-widest text-muted-foreground uppercase">
          Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {profile.stack.map((tool) => (
            <span
              key={tool}
              className="rounded-md border px-2.5 py-1 text-[13px] text-foreground/80"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* 03 — say hello */}
      <section className="mt-24">
        <SectionHeader index="03" title="say hello" />
        <p className="mb-6 text-[15px] text-muted-foreground">
          For OJT questions, collabs, or just to say hi — reach me here.
        </p>
        <div className="flex flex-col gap-3 border-y py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm">{profile.email}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-md border px-3 py-1.5 text-[11px] tracking-widest uppercase transition-colors hover:bg-muted"
            >
              {copied ? "Copied" : "Copy"}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-foreground px-3 py-1.5 text-[11px] tracking-widest text-background uppercase transition-opacity hover:opacity-80"
            >
              Open mail app
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Profile
