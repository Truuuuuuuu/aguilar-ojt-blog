import SocialCard from "@/components/social-card"

const Socials = () => {
  const socials = [
    {
      name: "Tru Aguilar",
      svgUrl: "/socials/facebook.svg",
      siteUrl: "https://www.facebook.com/Truuu04",
    },
    {
      name: "Truuuuuuuu",
      svgUrl: "/socials/github.svg",
      siteUrl: "https://github.com/Truuuuuuuu",
    },
    {
      name: "jethruel@gmail.com",
      svgUrl: "/socials/gmail.svg",
      siteUrl: "mailto:jethruel@gmail.com",
    },
  ]
  return (
    <>
      <div className="my-20">
        <h1 className="text-4xl">Connect With Me</h1>
        <p className="font-light opacity-70">
          Explore my interests, favorite sounds, and the things that inspire me.
        </p>
      </div>
      <div>
        {socials.map((social) => (
          <SocialCard
            key={social.name}
            name={social.name}
            svgUrl={social.svgUrl}
            siteUrl={social.siteUrl}
          />
        ))}
      </div>
    </>
  )
}

export default Socials
