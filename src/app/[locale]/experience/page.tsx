import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { experiences } from "@/content/experience";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/site";
import { Page } from "@/components/Page";
import { Timeline } from "@/components/Timeline";
import { StatusBadge } from "@/components/ui/Status";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/experience", d.meta.experience.title, d.meta.experience.description);
}

export default async function ExperiencePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  return (
    <Page>
      <header className="wrap pt-12 md:pt-20">
        <p className="eyebrow enter">{d.experiencePage.eyebrow}</p>
        <h1 className="enter mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] leading-[0.96] font-medium tracking-[-0.045em] text-balance" style={{ ["--d" as string]: 80 }}>
          {d.experiencePage.title}
        </h1>
      </header>

      <div className="wrap mt-16 grid gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          {experiences.map((x, i) => (
            <article key={x.slug} id={x.slug} className="scroll-mt-24 rounded-[1.5rem] border border-line bg-raised p-6 sm:p-8" data-reveal style={{ ["--reveal-delay" as string]: i * 80 }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted">
                  {x.period[locale]} · {x.place[locale]}
                </p>
                <StatusBadge kind={x.status} locale={locale} />
              </div>
              <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em]">{x.company}</h2>
              <p className="text-muted">{x.role[locale]}</p>
              <ul className="mt-6 flex flex-col gap-3 text-[15px] leading-relaxed">
                {x.highlights[locale].map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" aria-hidden />
                    <span className="text-muted">{h}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {x.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              {x.caseStudy && (
                <Link href={href(locale, `/experience/${x.slug}`)} transitionTypes={["nav-forward"]} className="group mt-7 inline-flex items-center gap-2 text-sm font-medium">
                  <span className="link-underline">{d.experienceSection.caseStudy}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              )}
            </article>
          ))}
        </div>
        <section aria-labelledby="timeline-h" className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 id="timeline-h" className="text-2xl font-medium tracking-tight">
              {d.experiencePage.timeline}
            </h2>
            <p className="mt-2 mb-10 text-[13.5px] leading-relaxed text-muted">{d.experiencePage.timelineIntro}</p>
            <Timeline locale={locale} />
          </div>
        </section>
      </div>
    </Page>
  );
}
