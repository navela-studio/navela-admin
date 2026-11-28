import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { APP_PATHS, SESSION_COOKIE } from "@/lib/auth/constants";
import { routing } from "@/i18n/routing";

const handleI18n = createMiddleware(routing);

const PROTECTED = APP_PATHS.filter((path) => path !== "/erro");
const AUTH_PAGES = ["/login", "/register", "/forgot-password"];

function localeOf(pathname: string) {
  for (const locale of routing.locales) {
    if (locale === routing.defaultLocale) continue;
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) return locale;
  }
  return routing.defaultLocale;
}

function stripLocale(pathname: string) {
  const locale = localeOf(pathname);
  if (locale === routing.defaultLocale) return pathname;
  const bare = pathname.slice(`/${locale}`.length);
  return bare.length > 0 ? bare : "/";
}

function withLocale(pathname: string, locale: string) {
  if (locale === routing.defaultLocale) return pathname;
  return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
}

function matches(pathname: string, prefixes: readonly string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/api")) return NextResponse.next();

  const path = stripLocale(pathname);
  const locale = localeOf(pathname);
  const signedIn = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (path === "/") {
    const dest = signedIn ? "/dashboard" : "/login";
    return NextResponse.redirect(new URL(withLocale(dest, locale), request.url));
  }

  if (matches(path, PROTECTED) && !signedIn) {
    const url = new URL(withLocale("/login", locale), request.url);
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (signedIn && matches(path, AUTH_PAGES)) {
    return NextResponse.redirect(new URL(withLocale("/dashboard", locale), request.url));
  }

  return handleI18n(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
