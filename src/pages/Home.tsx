import Masonry from "@/components/Masonry"
import CircularGallery from "@/components/CircularGallery"
import CountUp from "@/components/CountUp"

const Home = () => {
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

  return (
    <>
      <div className="flex h-screen w-full flex-col items-center md:flex-row">
        <div className="mt-5 flex w-full max-w-100 flex-col gap-5 px-8 md:mt-0">
          <h1 className="text-7xl font-semibold"> OJT ODYSSEY</h1>{" "}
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
      </div>

      <div className="my-10 flex justify-around gap-3 border-t border-b py-10 text-4xl">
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
            duration={1}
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
            duration={1}
            className="count-up-text"
            delay={0}
          />
          <p>months</p>
        </div>
      </div>

      <div>
        <div className="flex w-full flex-col items-center justify-center">
          <h3 className="text-5xl">SAFADECO</h3>
          <p className="text-center text-sm font-light opacity-70">
            Salvacion Farmers Development Cooperative Savings and Credit
          </p>
          <img
            src="safadeco.png"
            alt="safadeco"
            className="h-32 w-32 md:h-130 md:w-130"
          />
        </div>
      </div>
    </>
  )
}

export default Home
