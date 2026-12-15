// Browser-tab icon: "SC" monogram in the site's green accent.
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141417",
          borderRadius: 14,
          border: "3px solid rgba(52,211,153,0.45)",
          color: "#34d399",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        SC
      </div>
    ),
    size
  );
}
