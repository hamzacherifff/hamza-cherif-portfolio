import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { research } from "@/content/research";
import { pageMetadata } from "@/lib/seo";
import { Page } from "@/components/Page";
import { ResearchDiagram } from "@/components/ui/ResearchDiagram";
import { StatusBadge } from "@/components/ui/Status";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/research", d.meta.research.title, d.meta.research.description);
}

export default async function ResearchPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  const r = d.researchPage;
  return (
    <Page>
      <header className="wrap pt-12 md:pt-20">
        <div className="enter flex flex-wrap items-center gap-3">
          <StatusBadge kind="ongoing" locale={locale} />
          <span className="font-mono text-xs text-muted">
            {research.context[locale]} · {research.period[locale]}
          </span>
        </div>
        <h1 className="enter mt-6 max-w-5xl text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance" style={{ ["--d" as string]: 80 }}>
          {research.title[locale]}
        </h1>
      </header>

      <div className="wrap mt-14">
        <ResearchDiagram locale={locale} />
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {r.steps.map((s, i) => (
            <li key={s.k} className="bg-bg p-5" data-reveal style={{ ["--reveal-delay" as string]: i * 70 }}>
              <p className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-medium">{s.k}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{s.v}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap mt-20 grid gap-14 lg:grid-cols-2">
        <section aria-labelledby="r-what" data-reveal>
          <h2 id="r-what" className="eyebrow mb-3">
            {r.whatItIs}
          </h2>
          <p className="text-[17px] leading-relaxed">{research.objective[locale]}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {research.topics[locale].map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="r-part" data-reveal>
          <h2 id="r-part" className="eyebrow mb-3">
            {r.myPart}
          </h2>
          <p className="text-[17px] leading-relaxed">{research.role[locale]}</p>
        </section>
        <section aria-labelledby="r-why" data-reveal>
          <h2 id="r-why" className="eyebrow mb-3">
            {r.whyItMatters}
          </h2>
          <p className="text-[16px] leading-relaxed text-muted">{research.why[locale]}</p>
        </section>
        <section aria-labelledby="r-not" className="rounded-[1.25rem] border border-dashed border-line-strong p-6" data-reveal>
          <h2 id="r-not" className="eyebrow mb-3">
            {r.notYet}
          </h2>
          <p className="text-[16px] leading-relaxed text-muted">{r.notYetBody}</p>
        </section>
      </div>
    </Page>
  );
}
