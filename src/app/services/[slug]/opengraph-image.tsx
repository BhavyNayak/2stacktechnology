import { ImageResponse } from "next/og";
import { getService, services } from "@/data/services";

export const dynamic = "force-static";

export const alt = "2Stack Technologies service";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, color: "white",
          background: "linear-gradient(135deg, #6D3BEF 0%, #1E4FD8 55%, #38BDF8 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, letterSpacing: 2 }}>
          <span>TWO STACK</span>
          <span style={{ fontSize: 18, letterSpacing: 8, opacity: 0.8 }}>TECHNOLOGIES</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#FCD34D" }}>{`SERVICE ${s?.num ?? ""}`}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 16 }}>{s?.title}</div>
          <div style={{ fontSize: 30, marginTop: 20, opacity: 0.9, maxWidth: 960 }}>{s?.hero}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, opacity: 0.85 }}>2stacktechnologies.com · Stack · Innovate · Transform</div>
      </div>
    ),
    size,
  );
}
