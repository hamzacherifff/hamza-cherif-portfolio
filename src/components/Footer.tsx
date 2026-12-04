import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { profile } from "@/content/profile";
import { CONTENT_VERIFIED, formatDate, href } from "@/lib/site";
import { Monogram } from "./ui/Monogram";
import { ExternalLink } from "./ui/ExternalLink";

export function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const nav = [
    { path: "/work", label: d.nav.work },
    { path: "/experience", label: d.nav.experience },
    { path: "/research", label: d.nav.research },
    { path: "/about", label: d.nav.about },
    { path: "/contact", label: d.nav.contact },
  ];
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Monogram className="h-8 w-auto text-fg" title="Hamza Cherif" />
          <p className="max-w-sm text-sm text-muted">{d.footer.built}</p>
          <p className="max-w-sm text-xs text-faint">{d.footer.rights}</p>
          <p className="font-mono text-xs text-faint">
            {d.footer.updated} {formatDate(CONTENT_VERIFIED, locale)}
          </p>
        </div>
        <nav aria-label={d.a11y.mainNav}>
          <ul className="flex flex-col gap-2 text-sm">
            {nav.map((n) => (
              <li key={n.path}>
                <Link className="link-underline text-muted hover:text-fg" href={href(locale, n.path)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-col gap-2 text-sm">
          <li>
            <a className="link-underline text-muted hover:text-fg" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <ExternalLink locale={locale} href={profile.linkedin} className="text-muted hover:text-fg">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink locale={locale} href={profile.github} className="text-muted hover:text-fg">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <a className="link-underline text-muted hover:text-fg" href={profile.cv[locale]} download>
              {d.nav.cv} (PDF)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
