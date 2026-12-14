import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE, hasLocale, type Locale } from "@/i18n/config";

/**
 * Picks the visitor's locale:
 * 1. the language they chose before in the switcher (cookie),
 * 2. otherwise their browser preference (Accept-Language),
 * 3. otherwise the default.
 */
function getLocale(request: NextRequest): Locale {
  const fromCookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (fromCookie && hasLocale(fromCookie)) return fromCookie;

  // "es-AR,es;q=0.9,en;q=0.8" → ["es", "es", "en"] sorted by q
  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.split("-")[0].toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  return preferred.find(({ lang }) => hasLocale(lang))?.lang as Locale ?? DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocalePrefix) return;

  // e.g. "/" → "/es", "/foo" → "/en/foo"
  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip Next internals, API routes and any file with an extension (images, PDFs, favicon…)
    "/((?!_next|api|.*\\..*).*)",
  ],
};
