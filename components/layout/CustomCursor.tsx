"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let mouseX = 0,
      mouseY = 0,
      ringX = 0,
      ringY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], input, textarea");
      ringRef.current?.classList.toggle("cursor-ring--active", !!interactive);
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        @media (pointer: fine) { body { cursor: none; } a, button { cursor: none; } }
        .cursor-dot, .cursor-ring {
          position: fixed; top: 0; left: 0; z-index: 9999; pointer-events: none;
          margin-left: -4px; margin-top: -4px;
        }
        .cursor-dot { width: 8px; height: 8px; border-radius: 99px; background: var(--accent); }
        .cursor-ring {
          width: 34px; height: 34px; border-radius: 99px; margin-left: -17px; margin-top: -17px;
          border: 1px solid var(--accent); opacity: 0.5;
          transition: width .3s ease, height .3s ease, opacity .3s ease, background .3s ease;
        }
        .cursor-ring--active {
          width: 56px; height: 56px; margin-left: -28px; margin-top: -28px;
          opacity: 1; background: rgba(200,250,75,0.08);
        }
      `}</style>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}
