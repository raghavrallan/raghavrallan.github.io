import { ImageResponse } from "next/og";

// iOS ignores SVG favicons, so the home-screen icon is rasterised at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
// Required for `output: export` (GitHub Pages) — the PNG is baked, never served dynamically.
export const dynamic = "force-static";

export default function AppleIcon() {
  return new ImageResponse(
    (
      // Full-bleed and opaque: iOS applies its own mask and composites any
      // transparency onto white, which would leave pale corners.
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#05070a",
        }}
      >
        <div
          style={{
            width: 148,
            height: 148,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "4px solid #243343",
            borderRadius: 34,
            color: "#3ddc97",
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          rr
        </div>
      </div>
    ),
    size,
  );
}
