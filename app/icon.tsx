import { ImageResponse } from "next/og";

// File-based metadata: Next.js automatically serves this as the favicon
// (the browser-tab icon) and wires the <link rel="icon"> tag for you.
// No metadata change needed in layout.tsx for this to take effect.

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // Brand: lime accent background, near-black mark — most legible at 16–32px.
          background: "#c8fa4b",
          color: "#0a0a0a",
          fontSize: 24,
          fontWeight: 800,
          // System font is fine here; the glyph is tiny and shape-driven.
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          letterSpacing: "-1px",
          borderRadius: 6,
        }}
      >
        N
      </div>
    ),
    { ...size }
  );
}
