"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, switchLocalePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export function rememberLocale(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
}

/** EN / FR switch that keeps the current page and section. */
export function LanguageSwitch({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname() || `/${locale}`;
  const d = getDictionary(locale).a11y;
  return (
    <nav aria-label={d.language} className={`flex items-center gap-0.5 font-mono text-xs ${className}`}>
      {locales.map((l) => {
        const active = l === locale;
        return active ? (
          <span key={l} aria-current="true" className="rounded-full bg-raised px-2 py-1 text-fg">
            {l.toUpperCase()}
          </span>
        ) : (
          <Link
            key={l}
            href={switchLocalePath(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-label={`${l.toUpperCase()}, ${getDictionary(locale).a11y.switchTo}`}
            onClick={(e) => {
              rememberLocale(l);
              // keep the current section when switching language
              if (window.location.hash) {
                e.preventDefault();
                window.location.assign(switchLocalePath(pathname, l) + window.location.hash);
              }
            }}
            className="rounded-full px-2 py-1 text-muted transition-colors hover:text-fg"
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
