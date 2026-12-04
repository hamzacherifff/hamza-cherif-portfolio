import type { Locale } from "@/i18n/config";

/**
 * Canonical origin. Changing domains is one setting: NEXT_PUBLIC_SITE_URL on Vercel (see docs/SEO_GUIDE.md).
 * Canonical links, hreflang, sitemap, robots, Open Graph and JSON-LD all derive from it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamzacherif.vercel.app").replace(/\/$/, "");
export const SITE_HOST = new URL(SITE_URL).host;

/** The Vercel production host. Once a custom domain is canonical, it permanently redirects there. */
export const VERCEL_HOST = "hamzacherif.vercel.app";

/** Date the site first went live (ProfilePage.dateCreated). */
export const SITE_LAUNCHED = "2026-12-04";

/** Locale-prefixed internal path. `path` starts with "/" or is "" for home. */
export function href(locale: Locale, path = ""): string {
  if (!path || path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absolute(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Last date the factual content was checked against the CVs and the public repository. */
export const CONTENT_VERIFIED = "2026-12-04";

export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y!, (m ?? 1) - 1, d ?? 1)),
  );
}

/** "2026-12" → "Dec 2026" / "déc. 2026". */
export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y!, (m ?? 1) - 1, 1)));
}
