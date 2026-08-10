"use client";

import { useEffect, useState } from "react";

/** The four languages listed on his resumes, in their own scripts. */
const GREETINGS = [
  { text: "hello", lang: "en", dir: "ltr" as const },
  { text: "bonjour", lang: "fr", dir: "ltr" as const },
  { text: "السلام علیکم", lang: "ur", dir: "rtl" as const },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "pa", dir: "ltr" as const },
];

// No AnimatePresence: `mode="wait"` unmounts the old word before mounting the
// new one, which leaves a visible gap. Changing the key remounts the span and
// restarts a CSS fade instead, so something is always on screen.
export function Greeting({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (reduced) return;

    const id = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2600);
    return () => clearInterval(id);
  }, []);

  const current = GREETINGS[i];

  return (
    // Nastaliq is tall and steeply sloped, so the row needs real headroom.
    <span className="relative flex h-14 items-center justify-center overflow-hidden">
      <span
        key={current.lang}
        lang={current.lang}
        dir={current.dir}
        className={`script anim-up text-3xl ${className}`}
      >
        {current.text}
      </span>
    </span>
  );
}
