import WeeklyCard from "@/components/weekly-card"

const Weekly = () => {
  const weeklyImages = [
    { image: "/weekly-images/week1A.png", label: "Organizing Docs" },
    {
      image: "/weekly-images/week1B.png",
      label: "Helping prepare for the event",
    },
  ]
  const weeklyBlogs = [
    {
      id: 1,
      title: "Genesis",
      description:
        "My first week of OJT was a meaningful and exciting start to my journey as I became familiar with the workplace, my assigned tasks, and the people I would be working with. Throughout the week, I was introduced to the organization’s work environment, procedures, and expectations while gradually adapting to my responsibilities. I was also given opportunities to assist with office tasks, particularly document encoding and organizing information, which helped me improve my accuracy, time management, and attention to detail. Although it was my first week and there were still many things to learn, the experience allowed me to apply some of the skills I have gained in college while developing new skills through actual workplace experience. Overall, Week 1 helped me gain confidence, understand the importance of professionalism and teamwork, and prepare myself for the challenges and learning opportunities ahead in my OJT journey.",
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
          imgSource={weeklyImages}
        />
      ))}
    </>
  )
}

export default Weekly
