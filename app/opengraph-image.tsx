import { ImageResponse } from "next/og";

export const alt = "Gowin Buildworks — Turnkey Home Construction in Bangalore";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1F33",
          padding: "72px",
          color: "#F6F3EB",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              border: "2px solid #B88A3B",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#D4A955",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            G
          </div>
          <span
            style={{
              fontSize: "22px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#D4A955",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            Gowin Buildworks
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            Turnkey Home Construction in Bangalore
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#B8C4D0",
              fontFamily: "sans-serif",
            }}
          >
            Plot In. Keys Out. • Architecture • Civil • MEP • Interiors
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #1D3B5C",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B8C4D0",
            fontFamily: "sans-serif",
          }}
        >
          <span>Bengaluru, Karnataka</span>
          <span style={{ color: "#D4A955" }}>gowinbuildworks.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
