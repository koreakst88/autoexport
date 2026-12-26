import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "KoreDigital — бесплатный гайд Instagram и Meta Ads в ChatGPT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public/koredigital-mark.svg"),
  "base64",
);
const logoSrc = `data:image/svg+xml;base64,${logoData}`;

export default function GuideOpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "58px 72px",
        background:
          "radial-gradient(ellipse at 86% 12%, rgba(70, 91, 214, .26), transparent 38%), linear-gradient(135deg, #070b22 0%, #0b1028 100%)",
        color: "#f8f9fc",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img src={logoSrc} width={52} height={62} />
        <span style={{ color: "#f8f9fc", fontSize: 37, fontWeight: 700, letterSpacing: -1.4 }}>
          KoreDigital
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#a8b5e2",
            fontSize: 18,
            letterSpacing: 3,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 99,
              background: "#8d7df6",
            }}
          />
          БЕСПЛАТНЫЙ ПОШАГОВЫЙ ГАЙД
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 55,
            lineHeight: 1.12,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          <span>Instagram и Meta Ads</span>
          <span>в ChatGPT</span>
        </div>
        <div style={{ color: "#bac4dd", fontSize: 22 }}>
          PDF, веб-версия и архив с файлами для настройки
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(214, 221, 255, .2)",
          paddingTop: 18,
          color: "#aeb8d4",
          fontSize: 19,
        }}
      >
        <span>Гайд от Евгения Кима · KoreDigital</span>
        <span>koredigital.co.kr/guide</span>
      </div>
    </div>,
    size,
  );
}
