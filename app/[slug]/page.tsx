import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { friends, getFriend } from "../../lib/friends";
import { Marquee, Nav } from "../_ui/Chrome";
import ScrollFX from "../_ui/ScrollFX";
import Gallery from "./Gallery";
import OfferForm from "./OfferForm";

export const generateStaticParams = () => friends.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = getFriend((await params).slug);
  return f ? { title: `Just Listed: ${f.name} — Off Market`, description: f.tagline } : {};
}

export default async function Listing({ params }: { params: Promise<{ slug: string }> }) {
  const f = getFriend((await params).slug);
  if (!f) notFound();
  const them = f.pronoun === "he" ? "him" : "her";
  const vars = { ["--accent" as string]: f.accent, ["--accent2" as string]: f.accent2 };
  const letters = f.name.toUpperCase().split("");

  return (
    <div className="listing" style={vars}>
      <ScrollFX />
      <Marquee dark />
      <div className="wrap">
        <Nav cta={<a href="#offer" className="btn btn-sm">Submit an offer →</a>} />
      </div>

      {/* 01 — pinned hero: the name splits apart while the photo grows to fill the screen */}
      <section className="pin" data-sticky data-bg={f.accent}>
        <div className="stage">
          <p className="pin-kicker">● Just listed · MLS #{f.mls}</p>
          <h1 className="pin-name" aria-label={f.name} style={{ ["--n" as string]: letters.length }}>
            {letters.map((l, i) => (
              <span key={i} style={{ ["--d" as string]: i - (letters.length - 1) / 2 }}>{l}</span>
            ))}
          </h1>
          <div className="pin-photo">
            <img src={f.photos[0].src} alt={f.photos[0].alt} />
          </div>
          <div className="pin-caption">
            <p>{f.tagline}</p>
            <span className="price-tag">Asking price: <em>(priceless)</em></span>
          </div>
          <span className="scroll-hint">Scroll ↓</span>
        </div>
      </section>

      <main className="wrap">
        <section className="chapter" data-scroll data-bg="#f5f5f7">
          <ChapterHead n="01" title="The listing" />
          {/* The first photo is already the hero above, so the gallery starts from the second. */}
          {f.photos.length > 1 && <div data-reveal className="reveal"><Gallery photos={f.photos.slice(1)} /></div>}
          <div className="facts" data-reveal>
            {f.age > 0 && <div><span>Age</span><strong>{f.age}</strong></div>}
            <div><span>Location</span><strong>{f.location}</strong></div>
            <div><span>Height</span><strong>{f.height}</strong></div>
            {f.stats.map((s) => <div key={s.label}><span>{s.label}</span><strong>{s.value}</strong></div>)}
          </div>
          <div className="desc" data-reveal>
            {f.description.map((p, i) => <p key={i}>{p}</p>)}
            <p className="date"><em>(ideal first date)</em> {f.idealDate}</p>
          </div>
        </section>

        <section className="chapter split" data-scroll data-bg={f.accent}>
          <div className="block pros" data-reveal>
            <ChapterHead n="02" title="Features" />
            <ul>{f.features.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="block cons" data-reveal>
            <ChapterHead n="03" title="Disclosures" sub="(as required by law)" />
            <ul>{f.disclosures.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="deal"><strong>Dealbreakers:</strong> {f.dealbreakers.join(" · ")}</p>
          </div>
        </section>

        <section className="chapter dark" data-scroll data-bg="#141414">
          <ChapterHead n="04" title="Due diligence" />
          <p className="big-line" data-reveal>Check {them} out <em>(before you make an offer)</em>.</p>
          <div className="social-row" data-reveal>
            {f.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="social">
                <span>{s.label}</span><strong>{s.handle} ↗</strong>
              </a>
            ))}
          </div>
        </section>

        <section id="offer" className="chapter" data-scroll data-bg="#fff3d6">
          <ChapterHead n="05" title={`Make an offer`} />
          <div className="offer" data-reveal>
            <div className="offer-intro">
              <h3>On {f.name}<em>(serious inquiries only)</em></h3>
              <p>Only {f.name} sees what you send. If {f.pronoun}&rsquo;s interested, {f.pronoun}&rsquo;ll reach out.</p>
              {/* Same photo as the hero, so its description would just repeat: alt="" keeps screen readers from reading it twice. */}
              <img className="offer-photo" src={f.photos[0].src} alt="" />
              <p className="looking">Looking for: <strong>{f.lookingFor}</strong></p>
            </div>
            <OfferForm slug={f.slug} name={f.name} />
          </div>
        </section>

        <footer className="foot">
          Off Market is a joke made by friends, with real intentions. Your offer is stored privately and only shared
          with {f.name}. <Link href="/">See other listings →</Link>
        </footer>
      </main>
    </div>
  );
}

function ChapterHead({ n, title, sub }: { n: string; title: string; sub?: string }) {
  return (
    <header className="ch-head">
      <span className="ch-num">{n}</span>
      <h2>{title}{sub && <em>{sub}</em>}</h2>
    </header>
  );
}
