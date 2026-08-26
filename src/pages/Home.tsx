import Masonry from "@/components/Masonry"
import CircularGallery from "@/components/CircularGallery"
import CountUp from "@/components/CountUp"
import ShinyText from "@/components/ShinyText"
import TiltedCard from "@/components/TiltedCard"
import DomeGallery from "@/components/DomeGallery"
import Carousel from "@/components/Carousel"

interface HomeProps {
  onExplore: (tab: string) => void
}

const Home = ({ onExplore }: HomeProps) => {
  const items = [
    {
      id: "1",
      img: "https://picsum.photos/id/1015/600/900?grayscale",
      url: "https://example.com/one",
      height: 400,
    },
    {
      id: "2",
      img: "https://picsum.photos/id/1011/600/750?grayscale",
      url: "https://example.com/two",
      height: 250,
    },
    {
      id: "3",
      img: "https://picsum.photos/id/1020/600/800?grayscale",
      url: "https://example.com/three",
      height: 500,
    },
    {
      id: "4",
      img: "https://picsum.photos/id/1040/600/800?grayscale",
      url: "https://example.com/three",
      height: 400,
    },
    {
      id: "5",
      img: "https://picsum.photos/id/1019/600/800?grayscale",
      url: "https://example.com/three",
      height: 600,
    },
    {
      id: "6",
      img: "https://picsum.photos/id/1010/600/800?grayscale",
      url: "https://example.com/three",
      height: 600,
    },
    {
      id: "7",
      img: "https://picsum.photos/id/1025/600/800?grayscale",
      url: "https://example.com/three",
      height: 300,
    },
    {
      id: "8",
      img: "https://picsum.photos/id/1035/600/800?grayscale",
      url: "https://example.com/three",
      height: 200,
    },
    {
      id: "9",
      img: "https://picsum.photos/id/1025/600/800?grayscale",
      url: "https://example.com/three",
      height: 500,
    },
    {
      id: "10",
      img: "https://picsum.photos/id/1035/600/800?grayscale",
      url: "https://example.com/three",
      height: 300,
    },
    {
      id: "11",
      img: "https://picsum.photos/id/1025/600/800?grayscale",
      url: "https://example.com/three",
      height: 300,
    },
    {
      id: "12",
      img: "https://picsum.photos/id/1010/600/800?grayscale",
      url: "https://example.com/three",
      height: 390,
    },
    {
      id: "13",
      img: "https://picsum.photos/id/1025/600/800?grayscale",
      url: "https://example.com/three",
      height: 210,
    },
    {
      id: "14",
      img: "https://picsum.photos/id/1010/600/800?grayscale",
      url: "https://example.com/three",
      height: 210,
    },
    {
      id: "15",
      img: "https://picsum.photos/id/1015/600/800?grayscale",
      url: "https://example.com/three",
      height: 160,
    },
    {
      id: "16",
      img: "https://picsum.photos/id/1015/600/800?grayscale",
      url: "https://example.com/three",
      height: 120,
    },
  ]

  const team = [
    { name: "Jake Estera" },
    { name: "John Mark Farenas" },
    { name: "Ronnie Formento" },
    { name: "Ralph Marabillo" },
  ]

  return (
    <div className="space-y-10">
      <section className="flex h-screen w-full flex-col items-center md:flex-row">
        <div className="mt-5 flex w-full max-w-100 flex-col gap-5 px-8 md:mt-0">
          <ShinyText
            text="OJT ODYSSEY"
            speed={2}
            delay={0}
            color="#b5b5b5"
            shineColor="#ffffff"
            spread={120}
            direction="left"
            yoyo={false}
            pauseOnHover={false}
            disabled={false}

            className="text-7xl font-semibold"
          />

          <p className="text-justify opacity-70">
            This section chronicles my journey through On-the-Job Training. The
            challenges faced, skills gained, and lessons learned along the way.
            From adapting to a professional work environment to applying
            classroom knowledge in real-world scenarios, this odyssey reflects
            both growth and discovery as I navigate the path toward becoming a
            confident IT professional.
          </p>
        </div>
        <Masonry
          items={items}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover
          hoverScale={0.95}
          blurToFocus
          colorShiftOnHover={false}
        />
        <div className="relative -mt-25 h-150 w-full md:hidden">
          <CircularGallery
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.05}
            // Optionally load a custom font for the labels.
            // Accepts a stylesheet URL (e.g. Google Fonts) or a direct font file.
            fontUrl=""
            font="bold 30px Orbitron"
            scrollSpeed={2}
          />
        </div>
      </section>

      <section className="my-10">
        <p className="text-md font-extralight opacity-70">
          01 - Measured in Time
        </p>
        <div className="mt-2 grid grid-cols-2 justify-around gap-3 border-t border-b py-10 text-4xl md:grid-cols-4">
          <div className="flex flex-col items-center justify-center p-3">
            <CountUp
              from={0}
              to={488}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
              delay={0}
            />
            <p>hours</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3">
            <CountUp
              from={0}
              to={61}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
              delay={0}
            />
            <p>days</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3">
            <CountUp
              from={0}
              to={12}
              separator=","
              direction="up"
              duration={3}
              className="count-up-text"
              delay={0}
            />
            <p>weeks</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3">
            <CountUp
              from={0}
              to={2.8}
              separator=","
              direction="up"
              duration={3}
              className="count-up-text"
              delay={0}
            />
            <p>months</p>
          </div>
        </div>
      </section>

      <section>
        <p className="text-md font-extralight opacity-70">
          02 - The place behind the journey
        </p>
        <div className="mt-2 flex w-full flex-col items-center justify-center">
          <h3 className="text-5xl">SAFADECO</h3>
          <p className="mb-5 text-center text-sm font-light opacity-70">
            Salvacion Farmers Development Cooperative Savings and Credit
          </p>
          <img
            src="safadeco.jpeg"
            alt="safadeco"
            className="w-full md:h-100 md:w-130"
          />
        </div>
      </section>

      <section>
        <p className="text-md font-extralight opacity-70">
          03 - People along the way
        </p>
        <div className="mt-2 grid grid-cols-2 justify-around gap-5 md:grid-cols-4">
          {team.map((member) => (
            <div className="flex flex-col items-center justify-center gap-2">
              <TiltedCard
                imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                altText={member.name}
                captionText={member.name}
                containerHeight="180px"
                containerWidth="180px"
                imageHeight="180px"
                imageWidth="180px"
                rotateAmplitude={12}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip
                displayOverlayContent
              />
              <p>{member.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="text-md font-extralight opacity-70">
          04 - Chapters Unlocked
        </p>

        <div className="mt-2 h-screen">
          <DomeGallery
            fit={0.8}
            minRadius={600}
            maxVerticalRotationDeg={0}
            segments={34}
            dragDampening={2}
            grayscale
          />
        </div>

        <div className="flex w-full items-center justify-center p-5">
          <button
            onClick={() => onExplore("weekly")}
            className="flex cursor-pointer items-center gap-3 p-2 hover:text-gray-600"
          >
            <span>Explore My Journey</span>
            <span className="text-xl">&#8599;</span>
          </button>
        </div>
      </section>

      <section>
        <p className="text-md font-extralight opacity-70">
          05 - What I worked on
        </p>
        <div className="flex flex-col items-center justify-between gap-5 py-5 md:flex-row">
          <Carousel
            baseWidth={300}
            autoplay={false}
            autoplayDelay={3000}
            pauseOnHover={false}
            loop={false}
            round={false}
          />

          <Carousel
            baseWidth={300}
            autoplay={false}
            autoplayDelay={3000}
            pauseOnHover={false}
            loop={false}
            round={false}
          />
          <Carousel
            baseWidth={300}
            autoplay={false}
            autoplayDelay={3000}
            pauseOnHover={false}
            loop={false}
            round={false}
          />
        </div>
      </section>

      <section>
        <p className="text-md font-extralight opacity-70">
          06 - Where the journey led me
        </p>
        <div className="space-y-3 py-5 text-justify">
          <p>
            My OJT journey has been a valuable experience that allowed me to see
            how the knowledge and skills I learned in school can be applied in a
            real work environment. Throughout the training, I realized that
            working professionally requires more than technical knowledge—it
            also requires discipline, patience, communication, adaptability, and
            a willingness to learn. The tasks and challenges I encountered
            helped me become more confident in handling responsibilities and
            taught me how important it is to be organized, attentive to details,
            and open to feedback.
          </p>

          <p>
            Looking back, my OJT experience has helped me grow not only as a
            student but also as an aspiring professional. Every task, mistake,
            and accomplishment became part of my learning experience and gave me
            a better understanding of what it means to work in a professional
            environment. This journey taught me to appreciate the value of
            teamwork, responsibility, and continuous improvement. I am grateful
            for the experiences and lessons I gained during my OJT, as they have
            prepared me to face future challenges with greater confidence and a
            stronger sense of purpose.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Home
