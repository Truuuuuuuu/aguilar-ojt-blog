import WeeklyCard from "@/components/weekly-card"
import weeklyBlogs from "@/data/weekly"

const Weekly = () => {
  return (
    <>
      {weeklyBlogs.map((blog) => (
        <WeeklyCard
          key={blog.id}
          id={blog.id}
          title={blog.title}
          description={blog.description}
          imgSource={blog.images}
        />
      ))}
    </>
  )
}

export default Weekly
