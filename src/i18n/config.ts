export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "hc-locale";

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** A string available in every supported language. */
export type L = Record<Locale, string>;
export type LList = Record<Locale, string[]>;

export function t(value: L, locale: Locale): string {
  return value[locale];
}

/** Replace the locale segment of a pathname, keeping the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = target;
  else parts.splice(1, 0, target);
  const joined = parts.join("/");
  return joined.endsWith("/") && joined.length > 1 ? joined.slice(0, -1) : joined;
}

export const intlLocale: Record<Locale, string> = { en: "en-GB", fr: "fr-FR" };
