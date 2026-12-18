import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 600,
};

export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090A",
          color: "#F5F5F3",
          padding: "56px 68px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: 24,
            color: "#F5F5F3",
          }}
        >
          EverySpend
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#8C9C90",
            }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            A clearer view
            <br />
            of your money.
          </div>
          <div style={{ fontSize: 26, color: "#A3A3A0" }}>
            Manual expense entry. Optional on-device SMS import.
          </div>
        </div>
        <div style={{ fontSize: 18, color: "#8C9C90" }}>
          An Android expense tracker for everyday clarity.
        </div>
      </div>
    ),
    size,
  );
}
