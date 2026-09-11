import WeeklyCard from "@/components/weekly-card"

const Weekly = () => {
  const week1 = [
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
  ]

  const week2 = [
    {
      image: "/weekly-images/week2/week2A.jpeg",
      label: "Diagnosing PC Setup & Troubleshooting",
    },
    {
      image: "/weekly-images/week2/week2B.jpeg",
      label: "Preparing PCs for School Donation",
    },
    {
      image: "/weekly-images/week2/week2C.jpeg",
      label: "Assisting in Arangkada launching",
    },
    {
      image: "/weekly-images/week2/week2C2.jpeg",
      label: "The aftermath",
    },
    {
      image: "/weekly-images/week2/week2D1.jpeg",
      label: "PC cleaning and plastic wrapping",
    },
    {
      image: "/weekly-images/week2/week2E.jpeg",
      label: "Preparing Brochures",
    },
  ]

  const weeklyBlogs = [
    {
      id: 1,
      title: "Genesis",
      description: `My first week of internship was focused on getting familiar with the workplace and assisting with various administrative and technical tasks. I helped organize documents and prepare materials for an upcoming event. These activities taught me the importance of being organized, attentive to details, and prepared when working in a professional environment.

      I also had the opportunity to perform printer maintenance and troubleshooting. I assisted in identifying and resolving common printer issues to keep the equipment working properly. This experience helped me improve my problem-solving skills and showed me the importance of maintaining workplace equipment to avoid disruptions.

      One of the most hands-on tasks I experienced was assisting with the CCTV setup. I worked with the wiring, connected the cameras to the DVR, and helped ensure that the system was properly installed and functioning. Overall, my first week gave me valuable exposure to both technical and administrative work while helping me become more comfortable and adaptable in a professional environment.`,
      weeklyImages: week1,
    },

    {
      id: 2,
      title: "Benevolence",
      description: `During my second week of OJT, I was given different tasks that allowed me to improve my technical skills and gain more experience in handling computers. One of the tasks I worked on was diagnosing PC setups and troubleshooting computer related issues. I also helped prepare PCs that were going to be donated to schools by checking their condition and making sure they were properly prepared for use. Through these tasks, I learned the importance of being careful, patient, and systematic when working with computer hardware and identifying possible problems.

      Aside from technical tasks, I also had the opportunity to assist during the Arangkada launching. I helped with the preparations and other activities needed for the event. I also worked on cleaning PCs and wrapping them in plastic to keep them protected and presentable. This task taught me that proper maintenance and preparation are important, especially when handling equipment that will be transported or given to others. It also allowed me to experience working as part of a team and following instructions efficiently.

      Another task I completed during Week 2 was preparing brochures. This gave me experience in handling materials that would be used to provide information to other people. Overall, my second week of OJT was productive because I was able to experience both technical and non-technical responsibilities. Each task helped me develop my skills, improve my attention to detail, and become more comfortable working in a professional environment. I look forward to learning more and taking on new responsibilities in the following weeks.
      `,
      weeklyImages: week2,
    },
  ]
  return (
    <>
      {weeklyBlogs.map((blog) => (
        <WeeklyCard
          key={blog.id}
          id={blog.id}
          title={blog.title}
          description={blog.description}
          imgSource={blog.weeklyImages}
        />
      ))}
    </>
  )
}

export default Weekly
