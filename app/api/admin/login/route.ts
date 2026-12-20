import { NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_SECONDS, createSessionToken, safeEqual } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  const body = await request.json().catch(() => ({}));
  const password = typeof body?.password === "string" ? body.password : "";

  if (!expected || !safeEqual(password, expected)) {
    // Small pause to slow down password guessing.
    await new Promise((r) => setTimeout(r, 1000));
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return response;
}
