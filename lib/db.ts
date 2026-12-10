import { neon } from "@neondatabase/serverless";

// Vercel's Neon integration sets DATABASE_URL automatically.
export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

let ready = false;
export async function ensureSchema() {
  if (ready) return;
  const q = sql();
  await q`CREATE TABLE IF NOT EXISTS offers (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    friend_slug TEXT NOT NULL,
    full_name TEXT NOT NULL,
    age INT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    instagram TEXT,
    city TEXT,
    where_met TEXT,
    referred_by TEXT,
    occupation TEXT,
    first_date TEXT,
    why_you TEXT NOT NULL,
    green_flag TEXT,
    red_flag TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    ip TEXT
  )`;
  await q`CREATE INDEX IF NOT EXISTS offers_friend_idx ON offers (friend_slug, created_at DESC)`;
  ready = true;
}

export type Offer = {
  id: number; created_at: string; friend_slug: string; full_name: string; age: number;
  email: string; phone: string | null; instagram: string | null; city: string | null;
  where_met: string | null; referred_by: string | null; occupation: string | null;
  first_date: string | null; why_you: string; green_flag: string | null; red_flag: string | null;
  status: string;
};
