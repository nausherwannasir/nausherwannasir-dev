"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Fraction of the panel that must be scratched before it falls away on its own. */
const CLEAR_THRESHOLD = 0.42;
const BRUSH_RADIUS = 28;
/** getImageData is expensive, so only sample every Nth pointer move. */
const SAMPLE_EVERY = 12;

export function ScratchSkills({
  children,
  hint = "scratch to reveal",
}: {
  children: ReactNode;
  hint?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const moveCount = useRef(0);
  const [cleared, setCleared] = useState(false);
  const [started, setStarted] = useState(false);

  /** Paint the covering panel. Also used on resize. */
  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const { width, height } = wrap.getBoundingClientRect();
    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // setTransform (not scale) so repeated repaints never compound.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    ctx.fillStyle = "#c4271d";
    ctx.fillRect(0, 0, width, height);

    // Faint dot screen, so the panel reads as a printed surface.
    ctx.fillStyle = "rgba(244, 236, 225, 0.10)";
    for (let y = 9; y < height; y += 17) {
      for (let x = 9; x < width; x += 17) {
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = "#f4ece1";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const size = Math.max(14, Math.min(22, width * 0.024));
    // letterSpacing is Chromium-only; harmless where unsupported.
    try {
      (ctx as unknown as { letterSpacing: string }).letterSpacing = "0.22em";
    } catch {
      /* ignore */
    }
    ctx.font = `600 ${size}px Poppins, ui-sans-serif, system-ui, sans-serif`;
    ctx.fillText(hint.toUpperCase(), width / 2, height / 2 - size * 0.6);

    try {
      (ctx as unknown as { letterSpacing: string }).letterSpacing = "0.06em";
    } catch {
      /* ignore */
    }
    ctx.font = `400 ${size * 0.72}px Poppins, ui-sans-serif, system-ui, sans-serif`;
    ctx.fillStyle = "rgba(244, 236, 225, 0.72)";
    ctx.fillText("drag across the panel", width / 2, height / 2 + size * 0.95);
  }, [hint]);

  /** Rough fraction of pixels already erased. */
  const measureCleared = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return 0;

    const { width, height } = canvas;
    if (!width || !height) return 0;

    const { data } = ctx.getImageData(0, 0, width, height);
    const step = 8;
    let transparent = 0;
    let total = 0;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = data[(y * width + x) * 4 + 3];
        total++;
        if (alpha < 24) transparent++;
      }
    }
    return total ? transparent / total : 0;
  }, []);

  const erase = useCallback((x: number, y: number) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH_RADIUS * 2;

    // Join to the previous point so fast drags don't leave gaps.
    if (lastPoint.current) {
      ctx.beginPath();
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    lastPoint.current = { x, y };
  }, []);

  const pointFromEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (cleared) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    setStarted(true);
    lastPoint.current = null;
    const { x, y } = pointFromEvent(e);
    erase(x, y);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || cleared) return;
    const { x, y } = pointFromEvent(e);
    erase(x, y);

    moveCount.current += 1;
    if (moveCount.current % SAMPLE_EVERY === 0) {
      if (measureCleared() >= CLEAR_THRESHOLD) setCleared(true);
    }
  };

  const endStroke = () => {
    if (!drawing.current) return;
    drawing.current = false;
    lastPoint.current = null;
    if (!cleared && measureCleared() >= CLEAR_THRESHOLD) setCleared(true);
  };

  // Paint on mount, and repaint if the panel resizes (before it's cleared).
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (reduced) {
      setCleared(true);
      return;
    }

    paint();
    const observer = new ResizeObserver(() => {
      if (!cleared) paint();
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [paint, cleared]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="script text-2xl">
          {cleared ? "there they are" : "go on, scratch it"}
        </p>
        {!cleared && (
          <button type="button" onClick={() => setCleared(true)} className="pill">
            Reveal all
          </button>
        )}
      </div>

      <div
        ref={wrapRef}
        className="relative overflow-hidden rounded-[14px] border-2 border-red p-6 sm:p-10"
      >
        {children}

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-cleared={cleared ? "true" : "false"}
          className="scratch-canvas"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerLeave={endStroke}
          onPointerCancel={endStroke}
        />
      </div>

      {started && !cleared && (
        <p className="zine-body mt-3 text-ink-faint">Keep going…</p>
      )}
    </div>
  );
}
