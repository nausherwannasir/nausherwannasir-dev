import { ImageResponse } from "next/og";

// Apple touch icon — used when someone adds the site to an iOS home screen
// and by Safari. Next.js auto-wires <link rel="apple-touch-icon">.
// iOS draws its own rounded corners, so this uses a full-bleed dark field
// with the lime mark to match the OG image and tab icon.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2e1a16",
          color: "#c4271d",
          fontSize: 120,
          fontWeight: 800,
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          letterSpacing: "-4px",
        }}
      >
        N
      </div>
    ),
    { ...size }
  );
}
