import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const alt = `${site.conference.name} — ${site.announcement.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#081A34",
          backgroundImage:
            "radial-gradient(1200px 800px at 50% -10%, #142D4E 0%, #081A34 55%, #05122A 100%)",
          color: "#F5F2EA",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Corner accents */}
        <div style={cornerStyle("tl")} />
        <div style={cornerStyle("tr")} />
        <div style={cornerStyle("bl")} />
        <div style={cornerStyle("br")} />

        {/* Bunga Pecah Lapan silhouette, left + right */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 520 520"
          style={{ position: "absolute", left: -180, top: 55, opacity: 0.22 }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 45}, 260, 260)`}>
              <path
                d="M 260 52 Q 290 150 260 232 Q 230 150 260 52 Z"
                fill="#EBC16A"
                fillOpacity="0.18"
                stroke="#EBC16A"
                strokeOpacity="0.75"
                strokeWidth="1.4"
              />
            </g>
          ))}
          <circle cx="260" cy="260" r="12" fill="#EBC16A" />
          <circle cx="260" cy="260" r="230" fill="none" stroke="#EBC16A" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
        <svg
          width="520"
          height="520"
          viewBox="0 0 520 520"
          style={{ position: "absolute", right: -180, top: 55, opacity: 0.22 }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 45}, 260, 260)`}>
              <path
                d="M 260 52 Q 290 150 260 232 Q 230 150 260 52 Z"
                fill="#EBC16A"
                fillOpacity="0.18"
                stroke="#EBC16A"
                strokeOpacity="0.75"
                strokeWidth="1.4"
              />
            </g>
          ))}
          <circle cx="260" cy="260" r="12" fill="#EBC16A" />
          <circle cx="260" cy="260" r="230" fill="none" stroke="#EBC16A" strokeOpacity="0.4" strokeWidth="1" />
        </svg>

        <div
          style={{
            fontSize: 20,
            letterSpacing: 14,
            textTransform: "uppercase",
            color: "#EBC16A",
            fontFamily: "sans-serif",
            display: "flex",
          }}
        >
          {site.announcement.eyebrow}
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 148,
            lineHeight: 1,
            color: "#F5F2EA",
            fontFamily: "serif",
            display: "flex",
          }}
        >
          {site.announcement.headline}
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            fontStyle: "italic",
            color: "rgba(245, 242, 234, 0.85)",
            fontFamily: "serif",
            display: "flex",
          }}
        >
          {site.announcement.tagline}
        </div>

        {/* Divider */}
        <div
          style={{
            marginTop: 42,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ width: 100, height: 1, backgroundColor: "#EBC16A", opacity: 0.8 }} />
          <div
            style={{
              width: 12,
              height: 12,
              backgroundColor: "#EBC16A",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ width: 100, height: 1, backgroundColor: "#EBC16A", opacity: 0.8 }} />
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 32,
            letterSpacing: 10,
            color: "#EBC16A",
            fontFamily: "serif",
            display: "flex",
          }}
        >
          {site.period.label}
        </div>

        <div
          style={{
            marginTop: 14,
            fontSize: 16,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "rgba(245, 242, 234, 0.55)",
            fontFamily: "sans-serif",
            display: "flex",
          }}
        >
          {site.period.qualifier}
        </div>
      </div>
    ),
    { ...size },
  );
}

function cornerStyle(pos: "tl" | "tr" | "bl" | "br") {
  const base: React.CSSProperties = {
    position: "absolute",
    width: 56,
    height: 56,
    borderColor: "rgba(235, 193, 106, 0.6)",
    borderStyle: "solid",
    borderWidth: 0,
  };
  const px = 44;
  if (pos === "tl") return { ...base, top: px, left: px, borderTopWidth: 1, borderLeftWidth: 1 };
  if (pos === "tr") return { ...base, top: px, right: px, borderTopWidth: 1, borderRightWidth: 1 };
  if (pos === "bl") return { ...base, bottom: px, left: px, borderBottomWidth: 1, borderLeftWidth: 1 };
  return { ...base, bottom: px, right: px, borderBottomWidth: 1, borderRightWidth: 1 };
}
