// Link-preview image (LinkedIn, WhatsApp, Slack, X…), generated at build time.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Samikshya Baniya Chhetri — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(
    join(process.cwd(), "public", "profile-formal2-nobg.png")
  );
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#141417",
          backgroundImage:
            "radial-gradient(circle at 78% 45%, rgba(16,185,129,0.35), transparent 45%), radial-gradient(circle at 10% 0%, rgba(16,185,129,0.18), transparent 40%)",
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 80px",
            width: 720,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 6,
              color: "#34d399",
              textTransform: "uppercase",
            }}
          >
            Full Stack Developer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              marginTop: 20,
            }}
          >
            Samikshya Baniya Chhetri
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#a1a1aa",
              marginTop: 24,
              lineHeight: 1.35,
            }}
          >
            Building SajiloHMS & SajiloRMS at Sajilo Softwares with React,
            TypeScript and Node.js.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#71717a",
              marginTop: 40,
            }}
          >
            samikshyachhetri.com.np
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          height={590}
          style={{ position: "absolute", right: 70, bottom: 0 }}
        />
      </div>
    ),
    size
  );
}
