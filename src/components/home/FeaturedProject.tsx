import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { featuredProject as p } from "@/content/projects";
import { href } from "@/lib/site";
import { TiltCard } from "../ui/TiltCard";
import { ExternalLink } from "../ui/ExternalLink";
import { StatusBadge } from "../ui/Status";

export function FeaturedProject({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const shot = p.images[0]!;
  const metrics = [p.metrics[0]!, p.metrics[1]!, p.metrics[3]!, p.metrics[4]!];
  return (
    <section aria-labelledby="featured-title" className="wrap py-20 md:py-28">
      <p className="eyebrow mb-8" data-reveal>
        {d.featured.eyebrow}
      </p>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7" data-reveal>
          <Link
            href={href(locale, `/work/${p.slug}`)}
            transitionTypes={["nav-forward"]}
            className="block rounded-[1.5rem]"
            // duplicate of the "Read the case study" button for pointer users; kept out of the tab order
            tabIndex={-1}
            aria-hidden
          >
            <TiltCard className="rounded-[1.5rem]">
              <div className="overflow-hidden rounded-[1.5rem] border border-line bg-sunken p-2 shadow-[var(--shadow)] sm:p-3">
                <div className="flex items-center gap-1.5 px-2 pb-2 sm:pb-3" aria-hidden>
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="ml-3 truncate font-mono text-[10.5px] text-faint">internship-hunter-ai-one.vercel.app</span>
                </div>
                <ViewTransition name="ih-shot" share="morph" default="none">
                  <Image
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt[locale]}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    quality={85}
                    className="w-full rounded-xl transition-transform duration-700 ease-[var(--ease-out)] group-hover/tilt:scale-[1.012]"
                  />
                </ViewTransition>
              </div>
            </TiltCard>
          </Link>
        </div>

        <div className="flex flex-col lg:col-span-5" data-reveal style={{ ["--reveal-delay" as string]: 120 }}>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge kind="live" locale={locale} />
            <span className="font-mono text-xs text-muted">{p.category[locale]}</span>
          </div>
          <h2 id="featured-title" className="mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.035em]">
            {p.title[locale]}
          </h2>
          <p className="display mt-3 text-2xl text-muted italic">{p.tagline[locale]}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{p.summary[locale]}</p>

          <dl className="mt-8 grid grid-cols-2 border-t border-line">
            {metrics.map((m, i) => (
              <div key={m.value} className={`border-b border-line py-4 ${i % 2 === 0 ? "pr-4" : "border-l pl-4"}`}>
                <dt className="sr-only">{m.label[locale]}</dt>
                <dd>
                  <span className="block text-3xl font-medium tracking-tight tabular-nums">{m.value}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted">{m.label[locale]}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-faint">{p.metrics[0]!.context[locale]}</p>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={d.caseStudy.stack}>
            {["Python", "FastAPI", "PostgreSQL", "pgvector", "Next.js", "Docker"].map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={href(locale, `/work/${p.slug}`)}
              transitionTypes={["nav-forward"]}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink transition-transform active:scale-[0.97]"
            >
              {d.featured.readCase}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <ExternalLink locale={locale} href={p.live!} className="text-sm">
              {d.featured.live}
            </ExternalLink>
            <ExternalLink locale={locale} href={p.repo!} className="text-sm">
              {d.featured.code}
            </ExternalLink>
          </div>
          <p className="mt-6 text-xs text-faint">{p.aiDisclosure[locale]}</p>
        </div>
      </div>
    </section>
  );
}
