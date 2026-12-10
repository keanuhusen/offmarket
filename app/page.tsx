import Link from "next/link";
import { friends } from "../lib/friends";
import { Marquee, Nav } from "./_ui/Chrome";
import ScrollFX from "./_ui/ScrollFX";

export default function Home() {
  return (
    <>
      <ScrollFX />
      <Marquee />
      <main className="wrap">
        <Nav />

        <section className="home-hero" data-hero>
          <p className="kicker">→ Est. by their friends · {friends.length} active listings</p>
          <h1 className="mega">
            <span>Premium</span>
            <span>singles<em>(vetted)</em></span>
            <span className="outline">just listed.</span>
          </h1>
          <p className="lede">
            Every listing was put on the market by the people who know them best. Browse the photos, read the
            disclosures, and if you think you&rsquo;re the one, <em>(make an offer)</em>.
          </p>
        </section>

        <section className="fan" data-scroll data-bg="#141414">
          {friends.map((f, i) => (
            <Link key={f.slug} href={`/${f.slug}`} className="poster"
              style={{ ["--accent" as string]: f.accent, ["--accent2" as string]: f.accent2, ["--i" as string]: i - (friends.length - 1) / 2 }}>
              <div className="poster-img">
                <img src={f.photos[0].src} alt={f.photos[0].alt} />
                <span className="sticker">Just listed</span>
              </div>
              <div className="poster-body">
                <span className="num">0{i + 1}</span>
                <h2>{f.name}</h2>
                <p>{f.tagline}</p>
                <span className="go">View listing →</span>
              </div>
            </Link>
          ))}
        </section>

        <section className="steps" data-reveal data-bg="#fff3d6">
          <p className="kicker">→ How it works</p>
          <ol>
            <li><span>01</span><strong>Get scouted</strong>A friend of the listing hands you a QR code. Congrats.</li>
            <li><span>02</span><strong>Do your due diligence</strong>Photos, pros, cons, socials. Full disclosure.</li>
            <li><span>03</span><strong>Submit an offer</strong>Tell them why you&rsquo;re the one. Two minutes, tops.</li>
            <li><span>04</span><strong>Wait (cool)</strong>Only they see it. If it&rsquo;s a match, they reach out.</li>
          </ol>
        </section>

        <footer className="foot">
          A friends-only joke with real intentions. Not a dating service. Offers go straight to the person listed.
        </footer>
      </main>
    </>
  );
}
