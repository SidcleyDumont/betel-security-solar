import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Betel Security Solar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Imagem() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-original/logo-betel-original.jpeg"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#fff" }}>
      <div style={{ width: 560, height: 630, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={500} height={500} src={`data:image/jpeg;base64,${logo.toString("base64")}`} />
      </div>
      <div style={{ width: 640, height: 630, display: "flex", alignItems: "center", padding: 60, background: "#0e2a4f", color: "#fff", fontSize: 60, lineHeight: 1.15 }}>
        Energia e tecnologia a favor do seu negócio.
      </div>
    </div>,
    size,
  );
}
