export interface WeekImage {
  image: string
  label: string
}

export interface WeeklyBlog {
  id: number
  title: string
  description: string
  images: WeekImage[]
}
