import type { WeeklyBlog } from "./types"

const week8: WeeklyBlog = {
  id: 8,
  title: "Temporary fix to a major problem",
  description: `Our supervisor assigned us a task to temporarily fix a major problem and test if it works on every system unit and laptop used by employees in the main office and Sorsogon branch. This task was part of a temporary solution to address a major issue involving the database and the failure of the E-Coop system. We applied the configuration to the computers to help restore their functionality while the main issue was being addressed. Through this activity, I gained more experience in configuring computer systems and learned how IT personnel troubleshoot and respond to technical issues that affect daily office operations.

Aside from our technical tasks, we also participated in preparing Christmas decorations for the office. We helped create decorative gift boxes using recycled cardboard boxes, which we wrapped with shiny, colorful plastic materials. Although this activity was different from our usual IT-related responsibilities, it taught me the value of teamwork, creativity, and resourcefulness in the workplace. Overall, this week gave me the opportunity to experience both technical responsibilities and collaborative activities within the organization.`,
  images: [
    {
      image: "/weekly-images/week8/week8A.jpeg",
      label: "Running config on the system unit",
    },
    {
      image: "/weekly-images/week8/week8B.jpeg",
      label: "Testing if the config works",
    },
    {
      image: "/weekly-images/week8/week8C.jpeg",
      label: "Running the config also in their company laptops",
    },
    {
      image: "/weekly-images/week8/week8D.jpeg",
      label: "Creating a gift boxes decoration",
    },
  ],
}

export default week8
