"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Monogram } from "@/components/ui/Monogram";

export default function NotFound() {
  const seg = (usePathname() ?? "").split("/")[1];
  const locale: Locale = isLocale(seg) ? seg : "en";
  const d = getDictionary(locale).notFound;
  return (
    <main id="main" className="wrap flex min-h-[70vh] flex-col items-start justify-center pt-16">
      <title>{getDictionary(locale).meta.notFound}</title>
      <Monogram className="h-10 w-auto text-faint" />
      <p className="mt-8 font-mono text-xs text-muted">404 · BM25 0.00</p>
      <h1 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-tight font-medium tracking-[-0.04em]">{d.title}</h1>
      <p className="mt-3 text-muted">{d.body}</p>
      <Link href={`/${locale}`} className="mt-8 inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg">
        {d.home}
      </Link>
    </main>
  );
}
