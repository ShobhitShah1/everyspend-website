import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          backgroundColor: "#08090A",
          color: "#F5F5F3",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: 22,
            color: "#F5F5F3",
            alignSelf: "flex-start",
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

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            A clearer view
            <br />
            of your money.
          </div>
          <div style={{ fontSize: 26, color: "#A3A3A0", lineHeight: 1.35 }}>
            Your spending, balances and savings in one calm Android app.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 20,
            fontSize: 18,
            color: "#8C9C90",
          }}
        >
          <span>ANDROID APP</span>
          <span>MANUAL ENTRY</span>
          <span>OPTIONAL ON-DEVICE SMS IMPORT</span>
        </div>
      </div>
    ),
    size,
  );
}
