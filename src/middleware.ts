import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COZA_HOSTS = new Set(["anodeh.co.za", "www.anodeh.co.za"]);
const COM_HOST = "https://www.anodeh.com";
const FRAUD_PRODUCT = `${COM_HOST}/products/fraud-click-blocker`;

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const { pathname, search } = request.nextUrl;

  // Forward the whole public co.za site to anodeh.com. Keep /api here for crons/tag.
  if (COZA_HOSTS.has(host) && !pathname.startsWith("/api/")) {
    if (pathname === "/" || pathname === "") {
      return NextResponse.redirect(FRAUD_PRODUCT, 308);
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
