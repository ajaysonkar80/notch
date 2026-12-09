import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.tagline}`;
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
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(120% 120% at 15% 0%, #1b2a4a 0%, #0b0f18 45%, #060709 100%)",
          color: "#f3f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#f3f5f7",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              paddingBottom: 10,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#060709",
              }}
            />
          </div>
          <div style={{ fontSize: 26, letterSpacing: -1 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.02,
              letterSpacing: -3.5,
              maxWidth: 940,
            }}
          >
            The dead strip at the top of your screen, now the best part of it.
          </div>
          <div style={{ fontSize: 26, color: "#98a1ad" }}>
            7 days free · then INR 999/month · Windows 10 &amp; 11
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#69727e",
          }}
        >
          <span>A living island for Windows.</span>
          <span>{site.domain}</span>
        </div>
      </div>
    ),
    size,
  );
}
