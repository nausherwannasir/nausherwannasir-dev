import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "Nausherwan Nasir";
  const tag = searchParams.get("tag") ?? "nausherwannasir.dev";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          padding: "70px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              fontSize: 24,
              color: "#c8fa4b",
              textTransform: "uppercase",
              letterSpacing: "4px",
            }}
          >
            {tag}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 40 ? 64 : 80,
            fontWeight: 800,
            color: "#f4f4f0",
            lineHeight: 1.05,
            letterSpacing: "-2px",
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "#8a8a85",
            fontSize: 28,
          }}
        >
          <span style={{ color: "#f4f4f0", fontWeight: 700 }}>Nausherwan Nasir</span>
          <span>nausherwannasir.dev</span>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "8px",
            backgroundColor: "#c8fa4b",
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
