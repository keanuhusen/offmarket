import { NextResponse } from "next/server";
import { checkLogin, makeToken, SESSION_COOKIE } from "../../../lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const role = checkLogin(String(form.get("username") || ""), String(form.get("password") || ""));
  const url = new URL("/admin", req.url);
  if (!role) {
    url.searchParams.set("error", "1");
    return NextResponse.redirect(url, 303);
  }
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(SESSION_COOKIE, makeToken(role), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}
