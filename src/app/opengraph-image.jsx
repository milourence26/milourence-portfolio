import { ImageResponse } from "next/og";

export const alt = "Milourence Galendez — AI Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 15%, #123c38 0%, #071b1b 58%)",
          color: "#f2f6f3",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "999px",
              border: "2px solid #56e0bf",
              background: "#0c2927",
              color: "#56e0bf",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            MG
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#56e0bf",
                letterSpacing: "2px",
              }}
            >
              MILOURENCE C. GALENDEZ
            </span>
            <span style={{ fontSize: "18px", color: "#9eb3ad", marginTop: "4px" }}>
              BSIT Graduate · Misamis Oriental, Philippines
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-2px",
            }}
          >
            <span>AI Full Stack</span>
            <span style={{ color: "#56e0bf" }}>Developer</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#b7c9c3",
              maxWidth: "860px",
              lineHeight: 1.45,
            }}
          >
            Building practical, maintainable web applications with PHP, MySQL,
            JavaScript, React, and modern AI workflows.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #1a403d",
            fontSize: "19px",
            color: "#9af2d9",
          }}
        >
          <span>React · Node.js · PHP · MySQL · Claude Code · MCP</span>
          <span style={{ color: "#9eb3ad" }}>galendezmilourence@gmail.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
