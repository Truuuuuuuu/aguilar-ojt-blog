import type { WeeklyBlog } from "./types"

const week1: WeeklyBlog = {
  id: 1,
  title: "Genesis",
  description: `My first week of internship was focused on getting familiar with the workplace and assisting with various     administrative and technical tasks. I helped organize documents and prepare materials for an upcoming event. These activities taught me the importance of being organized, attentive to details, and prepared when working in a professional environment.

      I also had the opportunity to perform printer maintenance and troubleshooting. I assisted in identifying and resolving common printer issues to keep the equipment working properly. This experience helped me improve my problem-solving skills and showed me the importance of maintaining workplace equipment to avoid disruptions.

      One of the most hands-on tasks I experienced was assisting with the CCTV setup. I worked with the wiring, connected the cameras to the DVR, and helped ensure that the system was properly installed and functioning. Overall, my first week gave me valuable exposure to both technical and administrative work while helping me become more comfortable and adaptable in a professional environment.`,
  images: [
    { image: "/weekly-images/week1/week1A.png", label: "Organizing Docs" },
    {
      image: "/weekly-images/week1/week1B.png",
      label: "Helping prepare for the event",
    },
    {
      image: "/weekly-images/week1/week1C.png",
      label: "Printer maintenance & troubleshooting",
    },
    {
      image: "/weekly-images/week1/week1D.jpeg",
      label: "CCTV Wiring Connection",
    },
    {
      image: "/weekly-images/week1/week1D2.jpeg",
      label: "CCTV DVR Connection",
    },
    {
      image: "/weekly-images/week1/week1D3.jpeg",
      label: "CCTV Working Preview",
    },
  ],
}

export default week1
