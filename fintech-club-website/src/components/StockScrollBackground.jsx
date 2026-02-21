import { useEffect, useState, useMemo } from "react";

export default function StockScrollBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percent = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(percent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Generate subtle random candle data once
  const candles = useMemo(() => {
    const data = [];
    let base = 420;

    for (let i = 0; i < 25; i++) {
      const open = base + (Math.random() - 0.5) * 60;
      const close = open + (Math.random() - 0.5) * 80;
      const high = Math.min(open, close) - Math.random() * 40;
      const low = Math.max(open, close) + Math.random() * 40;

      base = close;

      data.push({
        x: i * 45 + 60,
        open,
        close,
        high,
        low,
      });
    }

    return data;
  }, []);

  return (
    <div className="fixed inset-0 -z0 pointer-events-none opacity-4 blur-[1.5px]">
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="w-full h-full"
        style={{
          transform: `translateY(${scrollProgress * -40}px)`,
        }}
      >
        {/* Background grid */}
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={i * 60}
            x2="1200"
            y2={i * 60}
            stroke="rgba(255,255,255,0.03)"
          />
        ))}

        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 60}
            y1="0"
            x2={i * 60}
            y2="600"
            stroke="rgba(255,255,255,0.02)"
          />
        ))}
<g transform="translate(0,0)">
  {candles.map((candle, i) => {
    const top = Math.min(candle.open, candle.close);
    const height = Math.max(Math.abs(candle.close - candle.open), 18);

    const color = i % 2 === 0 ? "#22c55e" : "#ef4444";

    return (
      <rect
        key={i}
        x={candle.x - 8}
        y={top}
        width="16"
        height={height}
        fill={color}
        opacity="0.35"
        rx="2"
      />
    );
  })}
</g>
      </svg>
    </div>
  );
}