import { NavLink } from "react-router-dom";
import logo from "../logo192.png"; // adjust path if needed

export default function Navbar() {
  const linkStyle =
    "relative px-2 py-1 transition duration-300 hover:text-cyan-400";

  const activeStyle = "text-cyan-400 after:w-full";

  return (
    <nav className="relative bg-black/90 backdrop-blur-md border-b border-cyan-800 shadow-[0_4px_30px_rgba(6,182,212,0.15)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-10 py-5 flex justify-between items-center">

        <NavLink to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Fintech Club Logo"
            className="w-9 h-9 object-contain transition duration-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
          />
          <span className="text-xl font-semibold text-white transition hover:text-cyan-400">
            Fintech Club
          </span>
        </NavLink>

        <div className="flex gap-8 text-sm font-medium">
          {["/", "/events", "/quiz"].map((path, index) => {
            const names = ["Home", "Events", "Quiz"];
            return (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md transition duration-300 ${isActive
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-white hover:text-cyan-400 hover:bg-cyan-500/5"
                  }`
                }
              >
                {names[index]}
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
    </nav>
  );
}