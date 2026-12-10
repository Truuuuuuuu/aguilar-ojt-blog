import type { WeeklyBlog } from "./types"
import week1 from "./week1"
import week2 from "./week2"
import week3 from "./week3"
import week4 from "./week4"
import week5 from "./week5"
import week6 from "./week6"
import week7 from "./week7"
import week8 from "./week8"
import week9 from "./week9"
import week10 from "./week10"
import week11 from "./week11"
import week12 from "./week12"

const allWeeks: WeeklyBlog[] = [
  week1,
  week2,
  week3,
  week4,
  week5,
  week6,
  week7,
  week8,
  week9,
  week10,
  week11,
  week12,
]

// Only weeks that have content are shown; empty week files stay hidden.
const weeklyBlogs: WeeklyBlog[] = allWeeks.filter(
  (week) => week.description.trim() !== "" || week.images.length > 0
)

export default weeklyBlogs
