interface FooterProps {
  onExplore: (tab: string) => void
}

const Footer = ({ onExplore }: FooterProps) => {
  return (
    <footer className="flex w-full flex-col justify-between gap-5 border-t-2 px-5 py-5 md:flex-row md:gap-2 md:px-0">
      <div>
        <p className="text-xl font-semibold">OJT ODYSSEY</p>
        <p className="text-sm opacity-70">
          A journey through 488 hours of learning, growth, and discovery.
        </p>
      </div>
      <div>
        <p className="text-md font-semibold">NAVIGATE</p>
        <ul className="flex flex-col items-start text-sm opacity-70">
          <button
            onClick={() => onExplore("home")}
            className="hover:text-gray-600"
          >
            Home
          </button>
          <button
            onClick={() => onExplore("weekly")}
            className="hover:text-gray-600"
          >
            Weekly
          </button>
          <button
            onClick={() => onExplore("profile")}
            className="hover:text-gray-600"
          >
            Profile
          </button>
        </ul>
      </div>

      <div>
        <p className="text-md font-semibold">CONNECT</p>
        <ul className="text-sm opacity-70">
          <li>
            <a
              href="https://github.com/Truuuuuuuu"
              target="_blank"
              className="hover:text-gray-600"
            >
              Github
            </a>
          </li>
          <li>
            <a href="mailto:jethruel@gmail.com" className="hover:text-gray-600">
              Gmail
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
