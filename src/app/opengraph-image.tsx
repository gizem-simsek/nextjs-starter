import { ImageResponse } from "next/og";

import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_DESCRIPTION}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background:
          "radial-gradient(circle at 14% 0%, #c9e4e3 0%, transparent 38%), linear-gradient(145deg, #f7f9f9 0%, #edf2f2 100%)",
        color: "#1c292d",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        padding: "72px",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "1px solid rgba(28, 41, 45, 0.14)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "64px",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            fontSize: "22px",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              background: "#10666f",
              borderRadius: "999px",
              display: "flex",
              height: "12px",
              marginRight: "16px",
              width: "12px",
            }}
          />
          Application foundation
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "92px",
              fontWeight: 600,
              letterSpacing: "-0.045em",
              lineHeight: 1,
            }}
          >
            {SITE_NAME}
          </div>
          <div
            style={{
              color: "#536469",
              display: "flex",
              fontSize: "30px",
              lineHeight: 1.4,
              marginTop: "28px",
              maxWidth: "900px",
            }}
          >
            {SITE_DESCRIPTION}
          </div>
        </div>

        <div
          style={{
            color: "#10666f",
            display: "flex",
            fontSize: "22px",
            fontWeight: 600,
          }}
        >
          Next.js · TypeScript · React Server Components
        </div>
      </div>
    </div>,
    size,
  );
}
