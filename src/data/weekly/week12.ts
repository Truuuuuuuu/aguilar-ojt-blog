import type { WeeklyBlog } from "./types"

// Week 12 — the final week of the OJT.
// Photos live in public/weekly-images/week12/; run `npm run thumbs` after adding new ones.
const week12: WeeklyBlog = {
  id: 12,
  title: "Exodus",
  description: `During the final week of my On-the-Job Training (OJT), we helped prepare and pack bags containing school supplies such as paper, crayons, pencils, ballpens, erasers, and glue. Each bag had a different color corresponding to a specific grade level, from Grade 1 to Grade 6, to make distribution more organized. We also assisted in repacking 2-kilogram bags of rice for distribution to the members of the Gubat branch. Aside from these activities, we prepared a small treat for the employees by purchasing pancit bilao and drinks as a simple way of showing our appreciation for their guidance and support throughout our training.

As our OJT came to an end, we received our certificates of completion and had a photo opportunity with the IT Department as a way to commemorate our experience. It was a memorable moment as we reflected on everything we had learned and experienced during our stay in the organization. This final week was not only about completing our assigned tasks but also about expressing gratitude to the people who helped us grow and learn. Overall, my OJT journey was a meaningful experience that allowed me to develop my technical skills, improve my teamwork and communication, and gain valuable insights into the actual working environment. With this, we officially concluded our training and bid farewell to the IT Department and the organization.`,
  images: [
    {
      image: "/weekly-images/week12/week12A.jpeg",
      label: "Preparing a Bag of School Supplies",
    },
    {
      image: "/weekly-images/week12/week12B.jpeg",
      label: "Organizing for Every Grade Level",
    },
    {
      image: "/weekly-images/week12/week12C.jpeg",
      label: "Repacking Rice for Distribution",
    },
    {
      image: "/weekly-images/week12/week12D.jpeg",
      label: "IT Department Photo",
    },
  ],
}

export default week12
