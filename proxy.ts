import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken, ROLE_HIERARCHY, type Role } from "./lib/auth";
import { i18n } from "./i18n.config";

/**
 * Route guards, expressed against the locale-less application path.
 *
 * BUGFIX: the previous rules were keyed on `/dashboard`, but every page lives
 * under `/[lang]/`, so the real request path is `/pt/dashboard`. The role
 * checks therefore never matched a single request and were dead code.
 */
type RouteRule = { roles: Role[] };

const ROUTE_RULES: Record<string, RouteRule> = {
  "/dashboard/users": { roles: ["SUPER_ADMIN"] },
  "/dashboard/suggestions": { roles: ["SUPER_ADMIN", "ADMIN"] },
  "/dashboard/words": { roles: ["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR"] },
  "/dashboard/posts": { roles: ["SUPER_ADMIN", "ADMIN", "AUTHOR"] },
  "/dashboard/newsletter": { roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"] },
  "/dashboard/revisions": { roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"] },
  "/dashboard/failed-searches": { roles: ["SUPER_ADMIN", "ADMIN", "EDITOR"] },
  "/dashboard/profile": { roles: ["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR"] },
};

function getRequiredRoles(appPath: string): Role[] | null {
  for (const [prefix, rule] of Object.entries(ROUTE_RULES)) {
    if (appPath === prefix || appPath.startsWith(`${prefix}/`)) {
      return rule.roles;
    }
  }
  return null;
}

const AUTH_COOKIE = "auth-token";

/** Strip a leading locale segment: `/pt/word/foo` -> `/word/foo`. */
function stripLocale(pathname: string): { appPath: string; locale: string | null } {
  for (const locale of i18n.locales) {
    if (pathname === `/${locale}`) return { appPath: "/", locale };
    if (pathname.startsWith(`/${locale}/`)) {
      return { appPath: pathname.slice(locale.length + 1), locale };
    }
  }
  return { appPath: pathname, locale: null };
}

/**
 * Fast, dependency-free locale negotiation.
 *
 * The previous implementation rebuilt a header map, ran `negotiator` and then
 * `@formatjs/intl-localematcher` on every request. With exactly two locales a
 * single pass over `Accept-Language` is equivalent and far cheaper at the edge
 * (and it removes two dependencies).
 */
function getLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale && (i18n.locales as readonly string[]).includes(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    for (const entry of acceptLanguage.split(",")) {
      const tag = entry.split(";")[0]?.trim().toLowerCase();
      if (!tag) continue;

      const base = tag.split("-")[0];
      const match = i18n.locales.find(
        (locale) => locale === tag || locale === base,
      );
      if (match) return match;
    }
  }

  return i18n.defaultLocale;
}

/** Paths that must never be locale-prefixed or auth-checked. */
const LOCALE_EXEMPT_PREFIXES = ["/_next/", "/api/", "/assets/"];
const LOCALE_EXEMPT_EXACT = new Set([
  "/favicon.ico",
  "/manifest.json",
  "/robots.txt",
  "/sitemap.xml",
  "/news-sitemap.xml",
  "/rss.xml",
  "/ads.txt",
  "/app-ads.txt",
]);

export default async function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase();
  if (host === "www.dicionarioangolano.com") {
    const canonicalUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      "https://dicionarioangolano.com",
    );
    return NextResponse.redirect(canonicalUrl, 301);
  }

  const pathname = request.nextUrl.pathname;
  const { appPath, locale } = stripLocale(pathname);
  const lang = locale ?? i18n.defaultLocale;

  // --- Auth guards (locale-aware) -----------------------------------------
  const isDashboardRoute =
    appPath === "/dashboard" || appPath.startsWith("/dashboard/");

  if (isDashboardRoute) {
    const token = request.cookies.get(AUTH_COOKIE)?.value;
    const loginUrl = new URL(`/${lang}/login`, request.url);

    if (!token) return NextResponse.redirect(loginUrl);

    const payload = await verifyToken(token);
    if (!payload) {
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete(AUTH_COOKIE);
      return response;
    }

    const requiredRoles = getRequiredRoles(appPath);
    if (requiredRoles) {
      const allowed = requiredRoles.some(
        (role) => ROLE_HIERARCHY[payload.role] >= ROLE_HIERARCHY[role],
      );
      if (!allowed) {
        return NextResponse.redirect(new URL(`/${lang}/dashboard`, request.url));
      }
    }

    return NextResponse.next();
  }

  if (appPath === "/login") {
    const token = request.cookies.get(AUTH_COOKIE)?.value;
    if (token) {
      const payload = await verifyToken(token);
      if (payload) {
        return NextResponse.redirect(new URL(`/${lang}/dashboard`, request.url));
      }
    }
    return NextResponse.next();
  }

  // --- Localization --------------------------------------------------------
  if (
    LOCALE_EXEMPT_EXACT.has(pathname) ||
    LOCALE_EXEMPT_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (locale === null) {
    const newUrl = new URL(
      `/${getLocale(request)}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
      request.url,
    );
    newUrl.search = request.nextUrl.search;

    return NextResponse.redirect(newUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Auth guards for localized dashboard & login pages.
    "/:lang(pt|en)/dashboard/:path*",
    "/:lang(pt|en)/login",
    // Unprefixed paths that need a locale redirect (skip already-prefixed /pt/* and /en/* public pages).
    "/((?!pt(?:/|$)|en(?:/|$)|api/|_next/static|_next/image|assets|favicon.ico|.*\\..*).*)",
  ],
};
