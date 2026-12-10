import { currentRole, visibleSlugs } from "../../../lib/auth";
import { sql, ensureSchema } from "../../../lib/db";

const cols = ["id", "created_at", "friend_slug", "status", "full_name", "age", "email", "phone", "instagram", "city",
  "where_met", "referred_by", "occupation", "first_date", "why_you", "green_flag", "red_flag"];
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  const role = await currentRole();
  if (!role) return new Response("Not logged in", { status: 401 });
  const want = new URL(req.url).searchParams.get("friend");
  const slugs = visibleSlugs(role).filter((s) => !want || s === want);
  await ensureSchema();
  const rows = await sql()`SELECT * FROM offers WHERE friend_slug = ANY(${slugs}) ORDER BY created_at DESC`;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv", "Content-Disposition": `attachment; filename="offers-${want || role}.csv"` },
  });
}
