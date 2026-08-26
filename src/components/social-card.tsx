type SocialCardProps = {
  name: string
  svgUrl: string
  siteUrl: string
}

const SocialCard = ({ siteUrl, name, svgUrl }: SocialCardProps) => {
  return (
    <a
      href={siteUrl}
      target="_blank"
      className="flex flex-col items-center justify-between gap-5 border-b-2 p-3 pb-3 hover:bg-primary/5 hover:text-gray-600 md:flex-row"
    >
      <img src={svgUrl} alt={name} className="h-8 w-48 md:h-16 md:w-80" />
      <div className="flex cursor-pointer items-center gap-2">
        <h3 className="text-xl">{name}</h3>
        <p className="text-2xl">&#8599;</p>
      </div>
    </a>
  )
}

export default SocialCard
