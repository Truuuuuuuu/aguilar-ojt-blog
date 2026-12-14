import AccordionGallery from "./AccordionGallery"
import { thumb } from "@/lib/images"
import DriftWall from "./DriftWall"
import LazyMount from "./LazyMount"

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
  // Mobile wall uses the same photos as the desktop gallery. Photos are
  // cycled to fill the wall so each column shows a mix, not one repeat.
  const driftWall = imgSource.length
    ? Array.from({ length: Math.max(15, imgSource.length) }, (_, i) => {
        const img = imgSource[i % imgSource.length]
        return { image: thumb(img.image), title: img.label }
      })
    : []

  return (
    <div className="border-b-2 p-5">
      <p className="text-sm font-extralight opacity-50">WEEK</p>
      <h1 className="mb-5 text-2xl font-semibold sm:text-3xl md:text-4xl">
        {String(id).padStart(2, "0")} — {title}
      </h1>
      {/* Each gallery is only built once its week scrolls near the screen, and
          only the one for this screen size (the other's wrapper is
          display:none, so it never mounts). Building all 12 weeks of both
          galleries up front made switching to this tab slow on phones. */}
      {imgSource.length > 0 && (
        <LazyMount className="hidden h-[460px] md:block">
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
        </LazyMount>
      )}
      {driftWall.length > 0 && (
        <LazyMount className="block h-100 md:hidden">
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
            // full-strength photos: phones have no hover to "light up" a tile
            dim={1}
            overlayColor="transparent"
            radius={14}
            roll={0}
            pauseOnHover={false}
            grayscale={false}
          />
        </LazyMount>
      )}

      <div className="mt-5 text-justify leading-relaxed font-light whitespace-pre-line">
        <p>{description}</p>
      </div>
    </div>
  )
}

export default WeeklyCard
