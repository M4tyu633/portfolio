import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        background: "#0b0c1c",
        height: 64,
        width: 64,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
      }}
    >
      <svg viewBox="0 0 46 24" width="56" height="30">
        <path
          fill="#fffaf0"
          d="M1 22V2h6v4h3v4h3V6h3V2h6v20h-5V10h-2v5H8v-5H6v12zm24 0V2h5v15h8v5z"
        />
        <path fill="#ffb563" d="M40 17h5v5h-5z" />
      </svg>
    </div>,
    size,
  );
}
