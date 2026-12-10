import { useRef } from "react"

import WeeklyCard from "@/components/weekly-card"
import WeekProgress from "@/components/WeekProgress"
import JourneyOutro from "@/components/JourneyOutro"
import weeklyBlogs from "@/data/weekly"

interface WeeklyProps {
  onExplore?: (tab: string) => void
}

const OJT_HOURS = 488

const Weekly = ({ onExplore }: WeeklyProps) => {
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  return (
    <div className="grid grid-cols-[1fr_2.25rem] gap-1 lg:grid-cols-[1fr_4rem] lg:gap-6">
      <div className="min-w-0">
        {weeklyBlogs.map((blog, i) => (
          <section
            key={blog.id}
            id={`week-${blog.id}`}
            ref={(el) => {
              sectionRefs.current[i] = el
            }}
            // keeps the week title clear of the sticky tab bar when jumped to
            className="scroll-mt-12"
          >
            <WeeklyCard
              id={blog.id}
              title={blog.title}
              description={blog.description}
              imgSource={blog.images}
            />
          </section>
        ))}

        <JourneyOutro
          weeks={weeklyBlogs.length}
          hours={OJT_HOURS}
          onExplore={onExplore}
          onBackToStart={() =>
            sectionRefs.current[0]?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            })
          }
        />
      </div>

      <aside>
        <WeekProgress
          weeks={weeklyBlogs}
          sectionRefs={sectionRefs}
          // fills the screen height below the sticky tab bar
          className="sticky top-14 h-[calc(100svh-5rem)]"
        />
      </aside>
    </div>
  )
}

export default Weekly
