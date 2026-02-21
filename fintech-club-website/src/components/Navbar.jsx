import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black border-b border-cyan-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white hover:text-cyan-400 transition"
        >
          Fintech Club
        </Link>

        {/* Links */}
        <div className="flex gap-8 text-white">

          <Link
            to="/"
            className="relative hover:text-cyan-400 transition duration-300
                       after:absolute after:left-0 after:-bottom-1
                       after:w-0 after:h-[2px] after:bg-cyan-400
                       after:transition-all after:duration-300
                       hover:after:w-full"
          >
            Home
          </Link>

          <Link
            to="/events"
            className="relative hover:text-cyan-400 transition duration-300
                       after:absolute after:left-0 after:-bottom-1
                       after:w-0 after:h-[2px] after:bg-cyan-400
                       after:transition-all after:duration-300
                       hover:after:w-full"
          >
            Events
          </Link>

          <Link
            to="/quiz"
            className="relative hover:text-cyan-400 transition duration-300
                       after:absolute after:left-0 after:-bottom-1
                       after:w-0 after:h-[2px] after:bg-cyan-400
                       after:transition-all after:duration-300
                       hover:after:w-full"
          >
            Quiz
          </Link>

        </div>
      </div>
    </nav>
  );
}