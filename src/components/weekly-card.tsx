import AccordionGallery from "./AccordionGallery"
import { thumb } from "@/lib/images"
import DriftWall from "./DriftWall"

type WeeklyImages = {
  image: string
  label: string
}
type WeeklyCardProps = {
  id: number
  title: string
  description: string
  imgSource: WeeklyImages[]
}

const WeeklyCard = ({ id, title, description, imgSource }: WeeklyCardProps) => {
  const driftWall = [
    {
      image: "https://picsum.photos/id/1015/600/400",
      title: "Peaks",
      href: "https://example.com/one",
    },
    {
      image: "https://picsum.photos/id/1025/600/400",
      title: "Pup",
      href: "https://example.com/two",
    },
    {
      image: "https://picsum.photos/id/1039/600/400",
      title: "Falls",
      href: "https://example.com/three",
    },
  ]

  return (
    <div className="border-b-2 p-5">
      <p className="text-sm font-extralight opacity-50">WEEK</p>
      <h1 className="mb-5 text-4xl font-semibold">
        {String(id).padStart(2, "0")} — {title}
      </h1>
      <AccordionGallery
        items={imgSource.map((img) => ({
          ...img,
          image: thumb(img.image, "lg"),
        }))}
        defaultIndex={2}
        expandRatio={0.52}
        trigger="hover"
        accentColor="#ffffff"
        overlayColor="#060010"
        textColor="#ffffff"
        grayscale
        showLabels
        duration={0.6}
        ease="power3.out"
        parallax={0.5}
        tilt={8}
        stagger={0.06}
        height={460}
        gap={10}
        radius={16}
        orientation="horizontal"
      />
      <div className="block h-100 md:hidden">
        <DriftWall
          items={driftWall}
          columns={5}
          tileWidth={200}
          tileHeight={132}
          gap={18}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={120}
          speed={42}
          direction="up"
          variance={0.45}
          parallax={0.6}
          lift={64}
          fade={0.6}
          dim={0.55}
          overlayColor="#060010"
          radius={14}
          roll={0}
          pauseOnHover={false}
          grayscale={false}
        />
      </div>

      <div className="mt-5 text-justify leading-relaxed font-light whitespace-pre-line">
        <p>{description}</p>
      </div>
    </div>
  )
}

export default WeeklyCard
