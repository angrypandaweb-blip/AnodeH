import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COZA_HOSTS = new Set(["anodeh.co.za", "www.anodeh.co.za"]);
const APP_HOST = "https://anodeh.vercel.app";
const COM_HOST = "https://www.anodeh.com";

/** App / account paths stay on the product deployment — not the company site. */
const APP_PREFIXES = [
  "/login",
  "/register",
  "/dashboard",
  "/activity",
  "/threats",
  "/protection",
  "/settings",
  "/billing",
  "/spam",
  "/forgot-password",
  "/reset-password",
  "/thank-you",
  "/blocked",
  "/cf.js",
];

function isAppPath(pathname: string) {
  return APP_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const { pathname, search } = request.nextUrl;

  // Clear anodeh.co.za for Google: send public traffic to .com, app traffic to vercel.app.
  // Keep /api on this deployment so crons and product APIs keep working.
  if (COZA_HOSTS.has(host) && !pathname.startsWith("/api/")) {
    if (isAppPath(pathname)) {
      return NextResponse.redirect(`${APP_HOST}${pathname}${search}`, 308);
    }
    if (pathname === "/" || pathname === "") {
      return NextResponse.redirect(`${COM_HOST}/products/fraud-click-blocker`, 308);
    }
    return NextResponse.redirect(`${COM_HOST}${pathname}${search}`, 308);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|\\.well-known/|favicon\\.ico|favicon-48\\.png|favicon-96\\.png|logo\\.png|icon\\.svg|icon\\.png|icon-192\\.png|icon-512\\.png|manifest\\.webmanifest|apple-icon(?:\\.png)?|opengraph-image(?:\\.png)?).*)",
  ],
};
