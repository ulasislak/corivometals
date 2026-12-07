import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isLocale, type Locale } from "@/i18n/locale";

function localeFromAccept(accept: string): Locale {
  const first = accept.split(",")[0]?.split(";")[0]?.trim() ?? "";
  if (first.startsWith("tr")) return "tr";
  if (first.startsWith("de")) return "de";
  return "en";
}

/** Strip /en|/de|/tr so legacy checks work for both bare and localized paths. */
function barePath(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|de|tr)(?=\/|$)/, "");
  return stripped.length > 0 ? stripped : "/";
}

/**
 * Old getcorivo.com CMMS / industry pages. They are not in this app.
 * Return 410 immediately — do not 307 into /en/... and then 404 (that keeps junk in the index).
 */
function isLegacyGonePath(pathname: string): boolean {
  const path = barePath(pathname);
  return path === "/guides" || path.startsWith("/guides/") || path === "/for" || path.startsWith("/for/");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isLegacyGonePath(pathname)) {
    return new NextResponse("Gone. This page is no longer published on getcorivo.com.", {
      status: 410,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=86400",
        "x-robots-tag": "noindex",
      },
    });
  }

  const matched = pathname.match(/^\/(en|de|tr)(?=\/|$)/);
  if (isLocale(matched?.[1])) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-corivo-locale", matched[1]);
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.cookies.set("corivo-locale", matched[1], {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  const saved = request.cookies.get("corivo-locale")?.value;
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const locale = isLocale(saved) ? saved : localeFromAccept(accept);
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|icon|opengraph-image|robots.txt|sitemap.xml|inbox|.*\\..*).*)"],
};
