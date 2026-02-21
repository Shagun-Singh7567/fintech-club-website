import { useEffect, useState } from "react";

function TypeLine({ text, delay = 0, speed = 25 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay, speed]);

  return <p className="text-green-400 text-left w-full">{displayed}</p>;
}

export default function TerminalHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % 3);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto bg-[#0d1117] border border-white/10 rounded-xl shadow-2xl overflow-hidden">

      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1e1e1e] border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-4 text-xs text-gray-400 font-mono">
          fintech@club:~$
        </span>
      </div>

      {/* Terminal Body */}
      <div className="relative px-6 py-8 font-mono text-sm sm:text-base min-h-[260px]">

        {/* Slide 1 — ORIGINAL */}
        <div
          className={`absolute inset-0 px-6 py-8 transition-opacity duration-50 ${
            active === 0 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <pre className="font-mono leading-tight tracking-wide">
            <span className="text-yellow-400 -ml-20">def()</span>

            {"\n"}
            <span className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.9)] text-4xl">
              {"{"}
            </span>
            <span className="text-white text-4xl font-bold">
              ₹
            </span>
            <span className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.9)] text-4xl">
              {"}"}
            </span>

            {"\n"}
            <span className="text-purple-400 ml-20">
              exit()
            </span>
          </pre>

          <p className="text-gray-400 mt-6">
            &gt; Fintech Club, VIT Bhopal
          </p>

          <p className="text-gray-500 mt-2">
            &gt; Innovate. Invest. Inspire.
          </p>
        </div>

        {/* Slide 2 */}
        <div
          className={`absolute inset-0 px-6 py-8 flex flex-col items-start transition-opacity duration-500 ${
            active === 1 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <p className="text-gray-500 mb-4 w-full">
            fintech@club:~$ ./mission
          </p>

          {active === 1 && (
            <div className="space-y-2 w-full">
              <TypeLine text="> Innovate" />
              <TypeLine text="> Invest"  delay={800}/>
              <TypeLine text="> Inspire." delay={1600} />
            </div>
          )}
        </div>

        {/* Slide 3 */}
        <div
          className={`absolute inset-0 px-6 py-8 flex flex-col items-start transition-opacity duration-500 ${
            active === 2 ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <p className="text-gray-500 mb-4 w-full">
            fintech@club:~$ ./about
          </p>

          {active === 2 && (
            <div className="space-y-2 w-full">
              <TypeLine text="> Founded in : 2022" />
              <TypeLine text="> Current number of members: 81" delay={800} />
              <TypeLine text="> Events conducted: 8" delay={1600} />
              <TypeLine text="> Faculty coordinator: Dr. Rudra Kalyan Nayak" delay={2400} />
            </div>
          )}
        </div>

      </div>

      {/* Slide Indicator */}
      <div className="absolute bottom-3 right-4 text-xs text-gray-500 font-mono">
        [{active + 1}/3]
      </div>
    </div>
  );
}