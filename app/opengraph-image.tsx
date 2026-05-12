import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site.config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #18181b 50%, #1e3a8a 100%)",
          padding: "80px",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#3b82f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {siteConfig.shortName.charAt(0)}
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 950,
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#a1a1aa",
              maxWidth: 900,
            }}
          >
            {siteConfig.description.length > 140
              ? `${siteConfig.description.slice(0, 140)}…`
              : siteConfig.description}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
