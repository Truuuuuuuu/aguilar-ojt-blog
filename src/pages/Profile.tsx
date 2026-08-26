import SocialCard from "@/components/social-card"
import ProfileCard from "@/components/ProfileCard"

const Profile = () => {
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
        <h1 className="text-4xl">About Me</h1>
        <p className="font-light opacity-70">
          I'm interested about technology, creative projects, and learning new
          things. I enjoy exploring ideas, building digital experiences, and
          finding inspiration along the way.
        </p>
      </div>
      <div className="flex w-full justify-center">
        <ProfileCard
          name="Jethruel Aguilar"
          title="Intern"
          handle="truuuu"
          status="Online"
          contactText="Contact Me"
          avatarUrl="/me.png"
          showUserInfo={false}
          enableTilt={true}
          enableMobileTilt={false}
          onContactClick={() => console.log("Contact clicked")}
          behindGlowColor="rgba(125, 190, 255, 0.67)"
          iconUrl="/assets/demo/iconpattern.png"
          behindGlowEnabled
          innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
        />
      </div>
      <div className="mt-20 mb-10">
        <h1 className="text-4xl">Connect With Me</h1>
        <p className="font-light opacity-70">
          Explore my interests, , and the things that inspire me.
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

export default Profile
