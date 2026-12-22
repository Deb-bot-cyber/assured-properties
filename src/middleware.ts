import { NextResponse, type NextRequest } from "next/server";

/** Fast presence check at the edge; the HMAC signature is verified server-side in the admin layout. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!req.cookies.get("admin_session")?.value) {
      const url = req.nextUrl.clone(); url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }
  if (pathname === "/admin/login" && req.cookies.get("admin_session")?.value) {
    const url = req.nextUrl.clone(); url.pathname = "/admin";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
