import { NextResponse, type NextRequest } from "next/server";
import { REQUIRE_LOGIN_FOR_PACKAGES } from "@/lib/config";
import { SESSION_COOKIE_NAME, verifyEdgeJwt } from "@/lib/auth-edge";

function buildRedirectUrl(request: NextRequest, pathname: string): URL {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  const headerHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();
  if (headerHost) {
    url.host = headerHost;
  }
  return url;
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifyEdgeJwt(token);

  // 1. Admin API routes: 401 if unauthenticated, 403 if non-admin
  if (pathname.startsWith("/api/admin")) {
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.next();
  }

  // 2. Permanently redirect /admin/login to the unified /login panel (no Email OTP step)
  if (pathname === "/admin/login") {
    return NextResponse.redirect(buildRedirectUrl(request, "/login"), 308);
  }

  // 3. All other /admin/** routes: return 404 to non-admins
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (!session || session.role !== "ADMIN") {
      const notFoundUrl = buildRedirectUrl(request, "/__vg_admin_not_found__");
      return NextResponse.rewrite(notFoundUrl, { status: 404 });
    }
    return NextResponse.next();
  }

  // 4. Authenticated account routes
  if (pathname === "/account" || pathname.startsWith("/account/")) {
    if (!session) {
      const loginUrl = buildRedirectUrl(request, "/login");
      loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 5. Package detail pages (/packages/[slug]) — public /packages list remains open
  if (
    REQUIRE_LOGIN_FOR_PACKAGES &&
    pathname.startsWith("/packages/") &&
    pathname !== "/packages/"
  ) {
    if (!session) {
      const loginUrl = buildRedirectUrl(request, "/login");
      loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
    "/account",
    "/account/:path*",
    "/packages/:slug+",
  ],
};
