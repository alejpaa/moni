import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const svg = await readFile(join(process.cwd(), "public/brand/moni-mascota.svg"));
  const mascot = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 96px",
          background: "#F7F6F8",
          color: "#1F1E22",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em" }}>moni</div>
          <div style={{ marginTop: 28, fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Tus finanzas en soles, claras y en un solo lugar.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#74727A" }}>
            Ingresos, gastos, cuentas, tarjetas y cuotas.
          </div>
        </div>
        <img src={mascot} width={300} height={330} alt="" />
      </div>
    ),
    size,
  );
}
