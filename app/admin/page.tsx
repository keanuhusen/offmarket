import Link from "next/link";
import { currentRole, visibleSlugs } from "../../lib/auth";
import { sql, ensureSchema, type Offer } from "../../lib/db";
import { friends, getFriend } from "../../lib/friends";
import { Marquee, Nav } from "../_ui/Chrome";

export const dynamic = "force-dynamic";
export const metadata = { title: "Agent Portal — Off Market", robots: { index: false } };

const STATUSES = [
  { key: "interested", label: "Interested" },
  { key: "maybe", label: "Maybe" },
  { key: "pass", label: "Pass" },
  { key: "new", label: "Unread" },
];

export default async function Admin({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const role = await currentRole();

  if (!role) {
    return (
      <main className="wrap narrow">
        <Nav cta={<span />} />
        <section className="login">
          <p className="eyebrow">Agent portal</p>
          <h1>See your offers</h1>
          <form method="post" action="/api/login" className="form">
            <label>Username<input name="username" placeholder="your listing name, e.g. carson" required autoCapitalize="none" /></label>
            <label>Password<input name="password" type="password" required /></label>
            {sp.error && <p className="err">That didn&rsquo;t work. Check with the wingman.</p>}
            <button className="btn">Log in</button>
          </form>
        </section>
      </main>
    );
  }

  const allowed = visibleSlugs(role);
  const isAdmin = role === "admin";
  const friendFilter = sp.friend && allowed.includes(sp.friend) ? sp.friend : null;
  const slugs = friendFilter ? [friendFilter] : allowed;
  const statusFilter = STATUSES.some((s) => s.key === sp.status) ? sp.status! : null;

  let offers: Offer[] = [];
  let counts: Record<string, number> = {};
  let dbError = "";
  try {
    await ensureSchema();
    const q = sql();
    offers = (statusFilter
      ? await q`SELECT * FROM offers WHERE friend_slug = ANY(${slugs}) AND status = ${statusFilter} ORDER BY created_at DESC LIMIT 500`
      : await q`SELECT * FROM offers WHERE friend_slug = ANY(${slugs}) ORDER BY created_at DESC LIMIT 500`) as Offer[];
    const c = await q`SELECT status, count(*)::int AS n FROM offers WHERE friend_slug = ANY(${slugs}) GROUP BY status`;
    counts = Object.fromEntries(c.map((r) => [r.status, r.n]));
  } catch (e) {
    dbError = (e as Error).message;
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const me = isAdmin ? null : getFriend(role);
  const qs = (o: Record<string, string | null>) => {
    const p = new URLSearchParams();
    const merged = { friend: friendFilter, status: statusFilter, ...o };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return s ? `/admin?${s}` : "/admin";
  };
  const back = qs({});

  return (
    <>
    <Marquee />
    <main className="wrap" style={me ? { ["--accent" as string]: me.accent, ["--accent2" as string]: me.accent2 } : undefined}>
      <Nav cta={<form method="post" action="/api/logout"><button className="btn btn-sm ghost">Log out</button></form>} />

      <section className="admin-head">
        <div>
          <p className="eyebrow">Agent portal{isAdmin ? " · all listings" : ""}</p>
          <h1>{me ? `${me.name}'s offers` : "All offers"}</h1>
          <p className="lede">{total} offer{total === 1 ? "" : "s"} received{counts.new ? ` · ${counts.new} unread` : ""}</p>
        </div>
        <div className="admin-actions">
          <a className="btn btn-sm" href={`/api/export${friendFilter ? `?friend=${friendFilter}` : ""}`}>Download CSV</a>
          {me && <Link className="btn btn-sm ghost" href={`/qr/${me.slug}`}>My QR code</Link>}
        </div>
      </section>

      {isAdmin && (
        <nav className="chips">
          <Link href={qs({ friend: null })} className={!friendFilter ? "on" : ""}>Everyone</Link>
          {friends.map((f) => (
            <Link key={f.slug} href={qs({ friend: f.slug })} className={friendFilter === f.slug ? "on" : ""}>
              {f.name} <small>({f.slug})</small>
            </Link>
          ))}
        </nav>
      )}
      <nav className="chips">
        <Link href={qs({ status: null })} className={!statusFilter ? "on" : ""}>All</Link>
        {STATUSES.map((s) => (
          <Link key={s.key} href={qs({ status: s.key })} className={statusFilter === s.key ? "on" : ""}>
            {s.label} {counts[s.key] ? `(${counts[s.key]})` : ""}
          </Link>
        ))}
      </nav>

      {dbError && <p className="err">Database not connected yet: {dbError}</p>}
      {!dbError && offers.length === 0 && (
        <p className="empty">No offers yet. Print the QR code and go touch grass.</p>
      )}

      <section className="offers">
        {offers.map((o) => (
          <article key={o.id} className={`offer-card s-${o.status}`}>
            <header>
              <div>
                <h3>{o.full_name}, {o.age}</h3>
                <p className="meta">
                  {[o.city, o.occupation].filter(Boolean).join(" · ")}
                  {isAdmin && <> · for <strong>{getFriend(o.friend_slug)?.name} ({o.friend_slug})</strong></>}
                </p>
              </div>
              <span className={`badge b-${o.status}`}>{o.status === "new" ? "Unread" : o.status}</span>
            </header>
            <dl>
              <dt>Why pick them</dt><dd>{o.why_you}</dd>
              {o.first_date && <><dt>First date pitch</dt><dd>{o.first_date}</dd></>}
              {o.green_flag && <><dt>Green flag</dt><dd>{o.green_flag}</dd></>}
              {o.red_flag && <><dt>Red flag</dt><dd>{o.red_flag}</dd></>}
              {o.where_met && <><dt>Found the listing</dt><dd>{o.where_met}</dd></>}
              {o.referred_by && <><dt>Sent by</dt><dd>{o.referred_by}</dd></>}
            </dl>
            <p className="contact">
              <a href={`mailto:${o.email}`}>{o.email}</a>
              {o.phone && <> · <a href={`tel:${o.phone}`}>{o.phone}</a></>}
              {o.instagram && <> · <a href={`https://instagram.com/${o.instagram.replace(/^@/, "")}`} target="_blank" rel="noopener noreferrer">{o.instagram}</a></>}
              <span className="when">{new Date(o.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
            </p>
            <div className="status-row">
              {STATUSES.filter((s) => s.key !== "new").map((s) => (
                <form key={s.key} method="post" action="/api/status">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="status" value={s.key} />
                  <input type="hidden" name="back" value={back} />
                  <button className={`pill p-${s.key} ${o.status === s.key ? "on" : ""}`}>{s.label}</button>
                </form>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
    </>
  );
}
