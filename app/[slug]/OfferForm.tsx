"use client";
import { useState } from "react";

export default function OfferForm({ slug, name }: { slug: string; name: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = Object.fromEntries(fd.entries());
    body.consent = fd.get("consent") === "on";
    body.friend_slug = slug;
    setState("sending");
    const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setError(data.error || "Something went wrong."); setState("idle"); return; }
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="sold">
        <span className="stamp">Offer received</span>
        <h3>Your offer is in.</h3>
        <p>{name} will review it personally. No pressure, no spam. If it&rsquo;s a match, you&rsquo;ll hear back.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="row">
        <label>Full name*<input name="full_name" required maxLength={120} /></label>
        <label>Age*<input name="age" type="number" min={18} max={99} required /></label>
      </div>
      <div className="row">
        <label>Email*<input name="email" type="email" required maxLength={200} /></label>
        <label>Phone<input name="phone" type="tel" maxLength={40} /></label>
      </div>
      <div className="row">
        <label>Instagram<input name="instagram" placeholder="@" maxLength={80} /></label>
        <label>City<input name="city" maxLength={120} /></label>
      </div>
      <div className="row">
        <label>What do you do?<input name="occupation" maxLength={120} /></label>
        <label>Where&rsquo;d you find this listing?
          <input name="where_met" placeholder="The park, a wedding, a QR code on a napkin…" maxLength={200} />
        </label>
      </div>
      <label>Who sent you here?<input name="referred_by" placeholder="The wingman's name, if you got it" maxLength={120} /></label>
      <label>Why should {name} pick you?*<textarea name="why_you" required rows={4} maxLength={2000} /></label>
      <label>Pitch your ideal first date<textarea name="first_date" rows={2} maxLength={600} /></label>
      <div className="row">
        <label>Your biggest green flag<input name="green_flag" maxLength={300} /></label>
        <label>Your most honest red flag<input name="red_flag" maxLength={300} /></label>
      </div>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>I&rsquo;m 18+, I understand this is a joke site run by {name}&rsquo;s friends, and I&rsquo;m OK with {name} seeing what I submit and contacting me.</span>
      </label>
      {error && <p className="err">{error}</p>}
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Submitting…" : "Submit my offer"}</button>
    </form>
  );
}
