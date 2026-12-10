# Off Market

Each friend is "listed" like a house: a photo gallery, a pitch, Features (pros), Disclosures (cons), socials, and a "Submit an Offer" application form. Every friend has their own login to see only the offers made to them. You have a master login that sees everyone.

Built with Next.js 15 + Neon Postgres, hosted on Vercel (same setup as the Ella site).

## Pages

| URL | What it is |
|---|---|
| `/` | All listings |
| `/carson`, `/annie-1`, `/annie-2`, `/kelsey` | Each friend's listing + application |
| `/qr/<slug>` | A printable "You've been scouted" card with a QR code to that friend's page |
| `/admin` | Agent portal. Log in with a friend's slug (e.g. `carson`, `kelsey`) + their password, or `admin` + your password |
| `/api/export` | CSV download of whatever offers you're allowed to see |

In the portal, friends can mark each offer **Interested / Maybe / Pass** and filter by status.

## Editing a friend

Everything is in **`lib/friends.ts`**: name, tagline, stats, description, features, disclosures, dealbreakers, ideal date, socials, accent color. Anything marked `TODO` is placeholder copy.

**Photos:** drop them in `public/friends/<slug>/` (JPG or WebP, portrait ~4:5, under 500 KB each) and update the `photos` list for that friend. Any number of photos works.

## Adding a friend

1. Copy a block in `lib/friends.ts` and give it a new `slug` (this becomes the URL).
2. Add their photos in `public/friends/<slug>/`.
3. In Vercel, add `AGENT_PASSWORD_<SLUG>` (uppercase, dashes become underscores, e.g. `annie-b` → `AGENT_PASSWORD_ANNIE_B`).
4. Redeploy.

## Deploy (about 10 minutes)

1. Push to GitHub:
   ```bash
   git init && git add . && git commit -m "Off Market"
   gh repo create off-market --private --source . --push
   ```
2. Import the repo at vercel.com/new and deploy.
3. **Storage → Create Database → Neon** and connect it to the project (this sets `DATABASE_URL`). The table creates itself on the first offer.
4. **Settings → Environment Variables**: add everything in `.env.example` (`ADMIN_PASSWORD`, one `AGENT_PASSWORD_*` per friend, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`).
5. Redeploy.
6. **Settings → Domains**: add your domain. Then set `NEXT_PUBLIC_SITE_URL` to it and redeploy, so the QR codes point to the real domain.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Protection

- A hidden honeypot field drops bot submissions.
- Each email can make at most 2 offers per friend per day.
- The server enforces an 18+ age limit and requires the consent checkbox.
- Friends can only see and update their own offers.
- The admin and QR pages are marked noindex.
