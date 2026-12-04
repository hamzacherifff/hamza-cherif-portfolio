import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata, profilePageJsonLd } from "@/lib/seo";
import { href } from "@/lib/site";
import { research } from "@/content/research";
import { Page, SectionHead } from "@/components/Page";
import { Hero } from "@/components/home/Hero";
import { EvidenceSearch } from "@/components/home/EvidenceSearch";
import { FeaturedProject } from "@/components/home/FeaturedProject";
import { ExperienceTeaser } from "@/components/home/ExperienceTeaser";
import { SkillsEvidence } from "@/components/home/SkillsEvidence";
import { JourneyMap } from "@/components/home/JourneyMap";
import { ContactBlock } from "@/components/home/ContactBlock";
import { ResearchDiagram } from "@/components/ui/ResearchDiagram";
import { StatusBadge } from "@/components/ui/Status";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return { ...pageMetadata(locale, "", d.meta.homeTitle, d.meta.homeDescription), title: { absolute: d.meta.homeTitle } };
}

export default async function Home({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd(locale, "", d.meta.homeTitle)) }} />
      <Hero locale={locale} />

      <section id="search" aria-labelledby="search-title" className="scroll-mt-20 border-t border-line">
        <div className="wrap py-20 md:py-28">
          <SectionHead id="search-title" eyebrow={d.search.eyebrow} title={d.search.title} intro={d.search.intro} />
          <div className="mt-12">
            <EvidenceSearch locale={locale} />
          </div>
        </div>
      </section>

      <FeaturedProject locale={locale} />

      <ExperienceTeaser locale={locale} />

      <section aria-labelledby="research-title" className="wrap py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow mb-4">{d.researchSection.eyebrow}</p>
            <h2 id="research-title" className="text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.04] font-medium tracking-[-0.03em] text-balance">
              {d.researchSection.title}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-fg">{d.researchSection.plain}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <StatusBadge kind="ongoing" locale={locale} />
              <span className="font-mono text-xs text-muted">{research.context[locale]}</span>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              <span className="text-fg">{research.title[locale]}.</span> {research.objective[locale]} {research.role[locale]}
            </p>
            <Link href={href(locale, "/research")} transitionTypes={["nav-forward"]} className="group mt-7 inline-flex items-center gap-2 text-sm font-medium">
              <span className="link-underline">{d.researchSection.cta}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ResearchDiagram locale={locale} />
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-title" className="border-t border-line">
        <div className="wrap py-20 md:py-28">
          <SectionHead id="skills-title" eyebrow={d.skillsSection.eyebrow} title={d.skillsSection.title} intro={d.skillsSection.intro} />
          <SkillsEvidence locale={locale} />
        </div>
      </section>

      <section aria-labelledby="journey-title" className="border-t border-line">
        <div className="wrap py-20 md:py-28">
          <SectionHead id="journey-title" eyebrow={d.journeySection.eyebrow} title={d.journeySection.title} intro={d.journeySection.intro} />
          <div className="mt-12">
            <JourneyMap locale={locale} />
          </div>
        </div>
      </section>

      <section aria-label={d.nav.contact} className="wrap pt-8 pb-4">
        <ContactBlock locale={locale} />
      </section>
    </Page>
  );
}
