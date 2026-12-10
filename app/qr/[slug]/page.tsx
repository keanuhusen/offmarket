import { notFound } from "next/navigation";
import { headers } from "next/headers";
import QRCode from "qrcode";
import { getFriend } from "../../../lib/friends";
import PrintButton from "./PrintButton";

export const metadata = { robots: { index: false } };

export default async function QR({ params }: { params: Promise<{ slug: string }> }) {
  const f = getFriend((await params).slug);
  if (!f) notFound();
  const h = await headers();
  const base = process.env.NEXT_PUBLIC_SITE_URL || `${h.get("x-forwarded-proto") || "https"}://${h.get("host")}`;
  const url = `${base.replace(/\/$/, "")}/${f.slug}?src=qr`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#1b1a17", light: "#ffffff" } });

  return (
    <main className="qr-page" style={{ ["--accent" as string]: f.accent, ["--accent2" as string]: f.accent2 }}>
      <div className="qr-card">
        <p className="eyebrow">Off Market · MLS #{f.mls}</p>
        <h1>You&rsquo;ve been <em>(scouted)</em></h1>
        <p>Someone thinks you&rsquo;d be great with <strong>{f.name}</strong>. Scan to see the listing and submit an offer.</p>
        <div className="qr" dangerouslySetInnerHTML={{ __html: svg }} />
        <p className="qr-url">{url.replace(/^https?:\/\//, "").replace("?src=qr", "")}</p>
      </div>
      <PrintButton />
    </main>
  );
}
