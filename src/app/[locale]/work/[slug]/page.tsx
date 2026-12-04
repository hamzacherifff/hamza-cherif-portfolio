import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { absolute, formatMonth, href } from "@/lib/site";
import { Page } from "@/components/Page";
import { StatusBadge } from "@/components/ui/Status";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ArchitectureDiagram } from "@/components/case/ArchitectureDiagram";
import { RankingDemo } from "@/components/case/RankingDemo";
import { BenchmarkChart } from "@/components/case/BenchmarkChart";
import { Gallery } from "@/components/case/Gallery";
import { ReadingProgress, Toc } from "@/components/case/ReadingProgress";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(locale) || !p) return {};
  return pageMetadata(locale, `/work/${slug}`, `${p.title[locale]}: ${p.tagline[locale]}`, p.summary[locale].slice(0, 155));
}

function H2({ id, n, children }: { id: string; n: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 text-[clamp(1.7rem,3vw,2.4rem)] leading-tight font-medium tracking-[-0.03em]" data-reveal>
      <span className="mr-3 align-middle font-mono text-sm text-faint">{n}</span>
      {children}
    </h2>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(l) || !p) notFound();
  const locale: Locale = l;
  const d = getDictionary(locale);
  const c = d.caseStudy;
  const shot = p.images[0]!;

  const toc = [
    { id: "problem", label: c.problem },
    { id: "approach", label: c.approach },
    { id: "architecture", label: c.architecture },
    { id: "ranking", label: c.ranking },
    { id: "evaluation", label: c.evaluation },
    { id: "decisions", label: c.decisions },
    { id: "deployment", label: c.deployment },
    { id: "limitations", label: c.limitations },
    { id: "role", label: c.role },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title[locale],
    description: p.summary[locale],
    codeRepository: p.repo,
    programmingLanguage: ["Python", "TypeScript"],
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    url: absolute(href(locale, `/work/${p.slug}`)),
    author: { "@type": "Person", name: "Hamza Cherif", url: absolute(href(locale)) },
    targetProduct: { "@type": "WebApplication", name: p.title[locale], url: p.live, applicationCategory: "BusinessApplication", operatingSystem: "Web" },
  };

  return (
    <Page>
      <ReadingProgress label={d.a11y.readingProgress} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <header className="wrap pt-10 md:pt-14">
        <Link href={href(locale, "/work")} transitionTypes={["nav-back"]} className="group inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg">
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
          {c.back}
        </Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="enter flex flex-wrap items-center gap-3">
              <StatusBadge kind="live" locale={locale} />
              <span className="font-mono text-xs text-muted">{p.category[locale]}</span>
            </div>
            <h1 className="enter mt-5 text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] font-medium tracking-[-0.05em]" style={{ ["--d" as string]: 80 }}>
              {p.title[locale]}
            </h1>
            <p className="enter display mt-4 text-[clamp(1.5rem,2.6vw,2.2rem)] text-accent italic" style={{ ["--d" as string]: 160 }}>
              {p.tagline[locale]}
            </p>
            <p className="enter mt-6 max-w-2xl text-[17px] leading-relaxed text-muted" style={{ ["--d" as string]: 240 }}>
              {p.summary[locale]}
            </p>
          </div>
          <dl className="enter grid grid-cols-2 content-start gap-x-6 gap-y-5 border-t border-line pt-6 text-sm lg:col-span-4 lg:mt-14" style={{ ["--d" as string]: 300 }}>
            <div>
              <dt className="eyebrow mb-1">{c.period}</dt>
              <dd>{formatMonth(p.start, locale)}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">{c.status}</dt>
              <dd>{d.status.live}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow mb-1">{c.role}</dt>
              <dd>{d.featured.roleNote}</dd>
            </div>
            <div className="col-span-2">
              <dt className="sr-only">{locale === "fr" ? "Liens" : "Links"}</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-2">
              <ExternalLink locale={locale} href={p.live!}>
                {d.featured.live}
              </ExternalLink>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5">
                <GithubIcon className="size-4" aria-hidden />
                <span className="link-underline">{d.featured.code}</span>
                <span className="sr-only">({d.a11y.external})</span>
              </a>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="wrap mt-12">
        <ViewTransition name="ih-shot" share="morph" default="none">
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt[locale]}
            priority
            sizes="(min-width: 1312px) 1216px, 94vw"
            quality={85}
            className="w-full rounded-[1.25rem] border border-line"
          />
        </ViewTransition>
        <p className="mt-2 text-[12.5px] text-faint">{shot.caption?.[locale]}</p>
      </div>

      <section aria-labelledby="metrics-h" className="wrap mt-16">
        <h2 id="metrics-h" className="eyebrow mb-5">
          {c.metrics}
        </h2>
        <dl className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3 lg:grid-cols-6">
          {p.metrics.map((m, i) => (
            <div key={m.value} className="flex flex-col border-r border-b border-line p-5" data-reveal style={{ ["--reveal-delay" as string]: i * 60 }}>
              <dt className="order-2 mt-1 text-[13px] leading-snug">{m.label[locale]}</dt>
              <dd className="order-1 text-3xl font-medium tracking-tight tabular-nums">{m.value}</dd>
              <dd className="order-3 mt-3 text-[11.5px] leading-snug text-faint">{m.context[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap mt-20 grid gap-12 xl:grid-cols-[12rem_1fr] xl:gap-16">
        <aside>
          <Toc items={toc} label={d.a11y.onThisPage} />
        </aside>
        <article className="flex min-w-0 flex-col gap-24">
          <section aria-labelledby="problem" className="grid gap-6 lg:grid-cols-2">
            <H2 id="problem" n="01">
              {c.problem}
            </H2>
            <div className="prose-body text-[16.5px] leading-relaxed text-muted" data-reveal>
              {c.problemBody.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="approach" className="grid gap-6 lg:grid-cols-2">
            <H2 id="approach" n="02">
              {c.approach}
            </H2>
            <div data-reveal>
              <p className="text-[16.5px] leading-relaxed text-muted">{c.approachBody}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.methods[locale].map((m) => (
                  <li key={m} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="architecture">
            <H2 id="architecture" n="03">
              {c.architecture}
            </H2>
            <p className="mt-4 mb-8 max-w-2xl text-[15px] leading-relaxed text-muted">{c.architectureIntro}</p>
            <ArchitectureDiagram locale={locale} />
          </section>

          <section aria-labelledby="ranking">
            <H2 id="ranking" n="04">
              {c.ranking}
            </H2>
            <p className="mt-4 mb-8 max-w-2xl text-[15px] leading-relaxed text-muted">{c.rankingIntro}</p>
            <RankingDemo locale={locale} />
          </section>

          {p.benchmark && (
            <section aria-labelledby="evaluation">
              <H2 id="evaluation" n="05">
                {c.evaluation}
              </H2>
              <p className="mt-4 mb-2 max-w-2xl text-[15px] leading-relaxed text-muted">{c.evaluationIntro}</p>
              <p className="mb-8 font-mono text-[12px] text-faint">{p.benchmark.corpus[locale]}</p>
              <BenchmarkChart locale={locale} rows={p.benchmark.rows} date={p.benchmark.date} source={p.benchmark.source} />
            </section>
          )}

          <section aria-labelledby="decisions">
            <H2 id="decisions" n="06">
              {c.decisions}
            </H2>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line md:grid-cols-2">
              {d.decisions.map((x, i) => (
                <li key={x.title} className="bg-bg p-6" data-reveal style={{ ["--reveal-delay" as string]: (i % 2) * 80 }}>
                  <p className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{x.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{x.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="deployment">
            <H2 id="deployment" n="07">
              {c.deployment}
            </H2>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <ul className="flex flex-col gap-3 text-[15px] leading-relaxed text-muted" data-reveal>
                {[p.metrics[2]!, p.metrics[4]!, p.metrics[5]!].map((m) => (
                  <li key={m.value} className="flex gap-3">
                    <span className="w-14 shrink-0 font-mono text-fg tabular-nums">{m.value}</span>
                    <span>
                      {m.label[locale]}. <span className="text-faint">{m.context[locale]}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div data-reveal>
                <p className="eyebrow mb-3">{c.stack}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12">
              <h3 className="eyebrow mb-4">{c.gallery}</h3>
              <Gallery images={p.images} locale={locale} />
            </div>
          </section>

          <section aria-labelledby="limitations" className="grid gap-6 lg:grid-cols-2">
            <H2 id="limitations" n="08">
              {c.limitations}
            </H2>
            <ul className="flex flex-col gap-3 text-[15px] leading-relaxed text-muted" data-reveal>
              {p.limitations[locale].map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-fg/50" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="role" className="grid gap-6 lg:grid-cols-2">
            <H2 id="role" n="09">
              {c.role}
            </H2>
            <div data-reveal>
              <p className="text-[16.5px] leading-relaxed text-fg">{p.contributions[locale]}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">{p.dataProvenance[locale]}</p>
              <h3 className="eyebrow mt-10 mb-3">{c.links}</h3>
              <ul className="flex flex-col gap-2 text-[15px]">
                <li>
                  <ExternalLink locale={locale} href={p.repo!}>
                    github.com/hamzacherifff/internship-hunter-ai
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink locale={locale} href={p.live!}>
                    internship-hunter-ai-one.vercel.app
                  </ExternalLink>
                </li>
                {p.docs?.map((doc) => (
                  <li key={doc.href}>
                    <ExternalLink locale={locale} href={doc.href} className="text-muted hover:text-fg">
                      {doc.label[locale]}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </Page>
  );
}
