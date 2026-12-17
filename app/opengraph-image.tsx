import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Yagnik Domadiya, Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0d1019", color: "#f5f3ee" }}>
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#a6baff" }}>MACHINE LEARNING ENGINEER</div>
        <div style={{ fontSize: 84, marginTop: 24, lineHeight: 1.05 }}>Yagnik Domadiya</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#a7a7a7" }}>AI assistants, computer vision and workforce scheduling.</div>
      </div>
    ),
    size,
  );
}
