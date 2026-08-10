"use client";

import { useEffect, useState } from "react";

/** Deterministic bar heights — an audio waveform, echoing the film's OS1 mark. */
const BARS = Array.from({ length: 28 }, (_, i) =>
  0.28 + 0.72 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))
);

export function ScrollWaveform() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const lit = Math.round(progress * BARS.length);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 left-5 z-40 hidden items-end gap-[3px] rounded-full bg-cream/85 px-3 py-2 shadow-sm backdrop-blur-sm md:flex"
    >
      {BARS.map((height, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full transition-[background-color,opacity] duration-300"
          style={{
            height: `${Math.round(height * 34)}px`,
            backgroundColor: i < lit ? "var(--red)" : "var(--ink-faint)",
            opacity: i < lit ? 1 : 0.35,
          }}
        />
      ))}
    </div>
  );
}
