import { NextResponse } from "next/server";
import { ADMIN_COOKIE, makeSessionToken, validLogin } from "@/lib/admin/auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const username = String(form.get("username") ?? "");
  const password = String(form.get("password") ?? "");
  if (!validLogin(username, password)) {
    return NextResponse.redirect(new URL("/admin?error=1", request.url), 303);
  }
  const res = NextResponse.redirect(new URL("/admin", request.url), 303);
  res.cookies.set(ADMIN_COOKIE, makeSessionToken(username), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
