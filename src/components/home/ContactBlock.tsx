"use client";

import { useEffect, useState } from "react";
import { Check, Copy, FileDown, Mail } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { profile } from "@/content/profile";
import { ExternalLink } from "../ui/ExternalLink";
import { Monogram } from "../ui/Monogram";

export function ContactBlock({ locale, headingLevel = 2 }: { locale: Locale; headingLevel?: 1 | 2 }) {
  const d = getDictionary(locale);
  const c = d.contactSection;
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState<string | null>(null);

  // The time only exists in the visitor's browser: nothing is rendered until it is known, so the
  // static HTML never carries a placeholder. Re-renders on each minute boundary.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: profile.timeZone });
    let id: number | undefined;
    const tick = () => {
      setTime(fmt.format(new Date()));
      id = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    tick();
    return () => window.clearTimeout(id);
  }, [locale]);

  const H = headingLevel === 1 ? "h1" : "h2";

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-raised p-7 sm:p-12">
      <p className="eyebrow">{headingLevel === 1 ? d.contactPage.eyebrow : c.eyebrow}</p>
      <H className="mt-5 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
        {headingLevel === 1 ? d.contactPage.title : c.title}
      </H>
      <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{c.body}</p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-transform active:scale-[0.98]"
        >
          <Mail className="size-[18px] transition-transform duration-300 group-hover:-rotate-6" aria-hidden />
          <span className="truncate">{profile.email}</span>
        </a>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            } catch {}
          }}
          className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors hover:border-fg"
        >
          {copied ? <Check className="size-4 text-accent" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          <span aria-live="polite">{copied ? c.copied : c.copy}</span>
        </button>
      </div>

      <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        <ExternalLink locale={locale} href={profile.linkedin} className="text-[15px]">
          LinkedIn
        </ExternalLink>
        <ExternalLink locale={locale} href={profile.github} className="text-[15px]">
          GitHub · {profile.githubHandle}
        </ExternalLink>
        <a href={profile.cv.en} download hrefLang="en" className="group inline-flex items-center gap-2 text-[15px]">
          <FileDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          <span className="link-underline">{c.cvEn}</span>
        </a>
        <a href={profile.cv.fr} download hrefLang="fr" className="group inline-flex items-center gap-2 text-[15px]">
          <FileDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          <span className="link-underline">{c.cvFr}</span>
        </a>
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 font-mono text-xs text-muted">
        <span className="min-h-[1lh]">
          {time && (
            <>
              <time className="text-fg tabular-nums">
                {time}
              </time>
              {c.localTime}
            </>
          )}
        </span>
        <Monogram className="h-6 w-auto text-faint" animated />
      </div>
    </div>
  );
}
