import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161513",
          border: "4px solid rgba(181, 154, 107, 0.45)",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            border: "2.5px solid #B59A6B",
            transform: "rotate(45deg)",
            position: "absolute",
          }}
        />
        <span
          style={{
            fontSize: 78,
            fontFamily: "Georgia, serif",
            fontWeight: 400,
            color: "#F4F0E8",
            letterSpacing: "0.02em",
            marginTop: -8,
          }}
        >
          A
        </span>
        <div
          style={{
            width: 11,
            height: 11,
            background: "#B59A6B",
            transform: "rotate(45deg)",
            position: "absolute",
            bottom: 50,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
