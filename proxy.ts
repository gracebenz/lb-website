import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "@/lib/admin-auth";

// Guards both the admin pages and the admin API (the API was previously unguarded).
export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

const PUBLIC_API = ["/api/admin/login", "/api/admin/logout"];
const PUBLIC_PAGES = ["/admin/login", "/admin/logged-out"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = await isValidSessionToken(request.cookies.get(ADMIN_COOKIE)?.value);

  if (pathname.startsWith("/api/admin")) {
    if (PUBLIC_API.includes(pathname) || isAuthenticated) return NextResponse.next();
    return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  }

  if (PUBLIC_PAGES.includes(pathname)) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/admin/works", request.url));
    }
    return NextResponse.next();
  }

  if (!isAuthenticated) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}
