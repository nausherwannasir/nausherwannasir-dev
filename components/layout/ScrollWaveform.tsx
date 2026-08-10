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
      // Lives inside the nav rather than floating: as a fixed overlay it sat
      // on top of body copy at shorter viewport heights.
      className="pointer-events-none hidden items-end gap-[3px] md:flex"
    >
      {BARS.map((height, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full transition-[background-color,opacity] duration-300"
          style={{
            height: `${Math.round(height * 20)}px`,
            backgroundColor: "var(--ink)",
            opacity: i < lit ? 0.9 : 0.25,
          }}
        />
      ))}
    </div>
  );
}
