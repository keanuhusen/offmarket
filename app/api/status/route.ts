import { NextResponse } from "next/server";
import { currentRole, visibleSlugs } from "../../../lib/auth";
import { sql, ensureSchema } from "../../../lib/db";

const STATUSES = ["new", "interested", "maybe", "pass"];

export async function POST(req: Request) {
  const role = await currentRole();
  if (!role) return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  const form = await req.formData();
  const id = Number(form.get("id"));
  const status = String(form.get("status"));
  const back = String(form.get("back") || "/admin");
  if (!Number.isInteger(id) || !STATUSES.includes(status)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  await ensureSchema();
  // Only update offers that belong to a listing this user can see.
  await sql()`UPDATE offers SET status = ${status} WHERE id = ${id} AND friend_slug = ANY(${visibleSlugs(role)})`;
  return NextResponse.redirect(new URL(back.startsWith("/admin") ? back : "/admin", req.url), 303);
}
