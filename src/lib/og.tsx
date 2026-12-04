import { ImageResponse } from "next/og";
import { SITE_URL } from "./site";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: dark paper, the HC mark, a headline and a mono footer line. */
export function ogCard({ eyebrow, title, accent, footer }: { eyebrow: string; title: string; accent?: string; footer: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0e0d", color: "#eeebe4", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="68" height="64" viewBox="0 0 34 32" fill="none">
            <path d="M25.58 7.97A12.5 12.5 0 1 0 25.58 24.03" stroke="#eeebe4" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M11.5 10.5v11M19 10.5v11M11.5 16H29" stroke="#eeebe4" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="31.2" cy="16" r="2" fill="#ff7a3d" />
          </svg>
          <div style={{ fontSize: 22, color: "#a8a49a", letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -3, fontWeight: 600 }}>{title}</div>
          {accent && <div style={{ fontSize: 56, lineHeight: 1.1, color: "#ff7a3d", marginTop: 12, fontStyle: "italic" }}>{accent}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a8a49a", borderTop: "1px solid #2a2926", paddingTop: 24 }}>
          <span>{footer}</span>
          <span>{new URL(SITE_URL).host}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
