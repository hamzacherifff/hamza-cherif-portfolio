import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0e0e0d" }}>
        <svg width="120" height="113" viewBox="0 0 34 32" fill="none">
          <path d="M25.58 7.97A12.5 12.5 0 1 0 25.58 24.03" stroke="#eeebe4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11.5 10.5v11M19 10.5v11M11.5 16H29" stroke="#eeebe4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="31.2" cy="16" r="2" fill="#ff7a3d" />
        </svg>
      </div>
    ),
    size,
  );
}
