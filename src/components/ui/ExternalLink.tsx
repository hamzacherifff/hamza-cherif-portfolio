import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

/** External link: new tab, noopener, an arrow that lifts on hover, and an announced hint. */
export function ExternalLink({
  href,
  children,
  locale,
  className = "",
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  locale: Locale;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${className}`}>
      <span className="link-underline">{children}</span>
      {arrow && (
        <ArrowUpRight
          className="size-[0.95em] shrink-0 transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
      <span className="sr-only">({getDictionary(locale).a11y.external})</span>
    </a>
  );
}
