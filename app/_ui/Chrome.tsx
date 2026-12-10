import Link from "next/link";

const words = ["Now showing", "Serious inquiries only", "Personally vetted", "Move-in ready", "Going off the market", "Priceless", "Scan · Browse · Offer"];

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...words, ...words];
  return (
    <div className={`marquee ${dark ? "dark" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <span key={k}>{row.map((w, i) => <b key={i}>{w}<i>✦</i></b>)}</span>
        ))}
      </div>
    </div>
  );
}

export function Nav({ cta }: { cta?: React.ReactNode }) {
  return (
    <header className="nav">
      <Link href="/" className="logo">OFF MARKET<em>(soon)</em></Link>
      {cta ?? <span className="nav-tag">Helping great people go off the market</span>}
    </header>
  );
}
