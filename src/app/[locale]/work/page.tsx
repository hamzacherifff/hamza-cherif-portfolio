import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { projects } from "@/content/projects";
import { research } from "@/content/research";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/site";
import { Page } from "@/components/Page";
import { StatusBadge } from "@/components/ui/Status";
import { TiltCard } from "@/components/ui/TiltCard";
import { ResearchDiagram } from "@/components/ui/ResearchDiagram";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/work", d.meta.work.title, d.meta.work.description);
}

/**
 * Layout adapts to the number of published projects: one project gets a full-width editorial
 * feature; two or more switch to a grid (and filters can be added once there are enough).
 */
export default async function Work({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  const published = projects.filter((p) => p.status !== "archived");
  const single = published.length === 1;

  return (
    <Page>
      <header className="wrap pt-12 md:pt-20">
        <p className="eyebrow enter">{d.workPage.eyebrow}</p>
        <h1 className="enter mt-5 max-w-4xl text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance" style={{ ["--d" as string]: 80 }}>
          {d.workPage.title}
        </h1>
        <p className="enter mt-6 max-w-2xl text-[17px] leading-relaxed text-muted" style={{ ["--d" as string]: 160 }}>
          {d.workPage.intro}
        </p>
      </header>

      <ul className={`wrap mt-16 grid gap-8 ${single ? "" : "md:grid-cols-2"}`}>
        {published.map((p) => {
          const shot = p.images[0]!;
          return (
            <li key={p.slug} data-reveal>
              <Link href={href(locale, `/work/${p.slug}`)} transitionTypes={["nav-forward"]} className="group grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className={single ? "lg:col-span-8" : "lg:col-span-12"}>
                  <TiltCard className="rounded-[1.5rem]">
                    <div className="overflow-hidden rounded-[1.5rem] border border-line bg-sunken p-2 sm:p-3">
                      <ViewTransition name="ih-shot" share="morph" default="none">
                        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt[locale]} sizes="(min-width: 1024px) 64vw, 100vw" className="w-full rounded-xl" />
                      </ViewTransition>
                    </div>
                  </TiltCard>
                </div>
                <div className={single ? "lg:col-span-4" : "lg:col-span-12"}>
                  <StatusBadge kind="live" locale={locale} />
                  <h2 className="mt-4 text-4xl font-medium tracking-[-0.035em]">{p.title[locale]}</h2>
                  <p className="display mt-2 text-xl text-muted italic">{p.tagline[locale]}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.summary[locale]}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                    <span className="link-underline">{d.featured.readCase}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="work-research" className="wrap mt-24 grid gap-8 border-t border-line pt-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <p className="eyebrow">{d.workPage.research}</p>
          <h2 id="work-research" className="mt-3 text-2xl font-medium tracking-tight">
            {research.title[locale]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{d.workPage.researchBody}</p>
          <Link href={href(locale, "/research")} className="group mt-5 inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-underline">{d.researchSection.cta}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <ResearchDiagram locale={locale} compact />
        </div>
      </section>
    </Page>
  );
}
