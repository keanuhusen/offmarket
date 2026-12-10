import { NextResponse } from "next/server";
import { sql, ensureSchema } from "../../../lib/db";
import { getFriend } from "../../../lib/friends";

const clip = (v: unknown, n = 600) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  // Honeypot: real people never see this field.
  if (clip(b.website)) return NextResponse.json({ ok: true });

  const friend = getFriend(clip(b.friend_slug, 60));
  if (!friend) return NextResponse.json({ error: "That listing doesn't exist." }, { status: 404 });

  const full_name = clip(b.full_name, 120);
  const email = clip(b.email, 200).toLowerCase();
  const why_you = clip(b.why_you, 2000);
  const age = Number(b.age);

  if (!full_name || !email || !why_you) return NextResponse.json({ error: "Name, email, and your pitch are required." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  if (!Number.isInteger(age) || age < 18 || age > 99) return NextResponse.json({ error: "Applicants must be 18 or older." }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ error: "Please check the consent box." }, { status: 400 });

  try {
    await ensureSchema();
    const q = sql();
    const recent = await q`SELECT count(*)::int AS n FROM offers
      WHERE email = ${email} AND friend_slug = ${friend.slug} AND created_at > now() - interval '1 day'`;
    if (recent[0].n >= 2) return NextResponse.json({ error: "You've already submitted an offer today. Play it cool." }, { status: 429 });

    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim().slice(0, 64);
    await q`INSERT INTO offers (friend_slug, full_name, age, email, phone, instagram, city, where_met, referred_by,
      occupation, first_date, why_you, green_flag, red_flag, ip)
      VALUES (${friend.slug}, ${full_name}, ${age}, ${email}, ${clip(b.phone, 40)}, ${clip(b.instagram, 80)},
      ${clip(b.city, 120)}, ${clip(b.where_met, 200)}, ${clip(b.referred_by, 120)}, ${clip(b.occupation, 120)},
      ${clip(b.first_date, 600)}, ${why_you}, ${clip(b.green_flag, 300)}, ${clip(b.red_flag, 300)}, ${ip})`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Our filing cabinet jammed. Try again in a minute." }, { status: 500 });
  }
}
