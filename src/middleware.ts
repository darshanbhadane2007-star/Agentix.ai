import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/login", "/api/auth"];

// Allowlist of safe redirect targets — prevents open redirect attacks where an
// attacker supplies callbackUrl=https://evil.com to phish users post-login.
const ALLOWED_REDIRECTS = [
  "/app/overview",
  "/app/traces",
  "/app/incidents",
  "/app/replays",
  "/app/releases",
  "/app/regression-tests",
  "/app/security",
  "/app/status",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Let public paths through without a session check
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Protect /app/* routes — always, not just in production.
  // NODE_ENV is set at build time and is unreliable for runtime decisions.
  if (pathname.startsWith("/app")) {
    // Only trust NextAuth's own session cookies — they are HttpOnly and signed
    // by the server. Never accept a client-settable "dev session" cookie.
    const hasToken =
      request.cookies.has("next-auth.session-token") ||
      request.cookies.has("__Secure-next-auth.session-token");

    if (!hasToken) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";

      // Validate callbackUrl against the allowlist to prevent open redirect.
      // Only pass it through if it's an explicit app route.
      const rawCallback = request.nextUrl.searchParams.get("callbackUrl") ?? "";
      if (ALLOWED_REDIRECTS.some((r) => rawCallback === r)) {
        loginUrl.searchParams.set("callbackUrl", rawCallback);
      }

      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*"],
};
