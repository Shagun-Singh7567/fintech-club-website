import { useEffect, useRef, useState } from "react";
import events from "../data/events.json";
import StockScrollBackground from "../components/StockScrollBackground";
export default function Events() {
  const [activeId, setActiveId] = useState(null);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.dataset.id);
            setActiveId(id);
          }
        });
      },
      {
        threshold: 0.6
      }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (

    <section className="bg-black text-white min-h-screen px-8 py-24">
       <StockScrollBackground/>
      <div className="max-w-4xl mx-auto flex flex-col gap-20">

        {events.map((event, index) => (
          <div
            key={event.id}
            data-id={event.id}
            ref={(el) => (refs.current[index] = el)}
            className={`bg-neutral-900 rounded-xl overflow-hidden
              border border-cyan-900
              transition-all duration-500
              ${activeId === event.id
                ? "opacity-100 scale-100 shadow-[0_0_30px_rgba(34,211,238,0.5)]"
                : "opacity-30 scale-95 blur-sm"
              }`}
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">
                {event.title}
              </h2>

              <p className="leading-relaxed mb-4">
                {event.description}
              </p>

              <span className="text-sm text-cyan-400">
                {event.date}
              </span>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}