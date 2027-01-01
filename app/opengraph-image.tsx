import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The share image for every page (Open Graph + Twitter): 1200×630, the COSMONUS wordmark
// and tagline in white on near-black.

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#080808",
          backgroundImage: "radial-gradient(900px 560px at 88% 0%, rgba(201,204,210,0.26), rgba(201,204,210,0) 70%)",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "0.16em" }}>COSMONUS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: 900 }}>Building Real-World Intelligence.</div>
          <div style={{ fontSize: 30, opacity: 0.82, maxWidth: 900 }}>
            Products. Solutions. Studio.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
