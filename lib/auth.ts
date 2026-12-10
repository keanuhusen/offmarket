import crypto from "crypto";
import { cookies } from "next/headers";
import { friends } from "./friends";

const COOKIE = "wr_session";
const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "dev-secret-change-me";

// Each friend's password lives in an env var: AGENT_PASSWORD_CARSON, AGENT_PASSWORD_ANNIE_1, ...
export const envKeyFor = (slug: string) => "AGENT_PASSWORD_" + slug.toUpperCase().replace(/[^A-Z0-9]/g, "_");

function safeEq(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** Returns "admin" (sees everyone), a friend slug, or null. */
export function checkLogin(username: string, password: string): string | null {
  const u = username.trim().toLowerCase();
  if (!password) return null;
  if (u === (process.env.ADMIN_USER || "admin").toLowerCase()) {
    const p = process.env.ADMIN_PASSWORD;
    return p && safeEq(password, p) ? "admin" : null;
  }
  const f = friends.find((f) => f.slug === u);
  if (!f) return null;
  const p = process.env[envKeyFor(f.slug)];
  return p && safeEq(password, p) ? f.slug : null;
}

const sign = (v: string) => crypto.createHmac("sha256", secret()).update(v).digest("base64url");

export function makeToken(role: string) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 14; // 14 days
  const body = `${role}.${exp}`;
  return `${body}.${sign(body)}`;
}

export async function currentRole(): Promise<string | null> {
  const tok = (await cookies()).get(COOKIE)?.value;
  if (!tok) return null;
  const i = tok.lastIndexOf(".");
  const body = tok.slice(0, i), sig = tok.slice(i + 1);
  if (!safeEq(sig, sign(body))) return null;
  const j = body.lastIndexOf(".");
  const role = body.slice(0, j), exp = Number(body.slice(j + 1));
  if (!exp || exp < Date.now()) return null;
  return role;
}

/** Which friend slugs this role may see. */
export const visibleSlugs = (role: string) => (role === "admin" ? friends.map((f) => f.slug) : [role]);

export const SESSION_COOKIE = COOKIE;
