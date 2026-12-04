import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { experiences } from "@/content/experience";
import { href } from "@/lib/site";
import { SectionHead } from "../Page";
import { BeforeAfter } from "../ui/BeforeAfter";
import { StatusMark } from "../ui/Status";

export function ExperienceTeaser({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const [axodyn, nowcode] = [experiences[0]!, experiences[1]!];
  return (
    <section aria-labelledby="exp-title" className="border-y border-line bg-raised/40">
      <div className="wrap py-20 md:py-28">
        <SectionHead id="exp-title" eyebrow={d.experienceSection.eyebrow} title={d.experienceSection.title} />

        <article className="mt-14 grid gap-10 lg:grid-cols-12" aria-labelledby="axodyn-h">
          <div className="lg:col-span-5" data-reveal>
            <div className="flex items-center gap-3 font-mono text-xs text-muted">
              <StatusMark kind="past" />
              <span>{axodyn.period[locale]}</span>
              <span aria-hidden>·</span>
              <span>{axodyn.place[locale]}</span>
            </div>
            <h3 id="axodyn-h" className="mt-4 text-4xl font-medium tracking-[-0.03em]">
              {axodyn.company}
            </h3>
            <p className="mt-1 text-muted">{axodyn.role[locale]}</p>
            <ul className="mt-6 flex flex-col gap-3 text-[15px] leading-relaxed">
              {axodyn.highlights[locale].slice(1).map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" aria-hidden />
                  <span className="text-muted">{h}</span>
                </li>
              ))}
            </ul>
            <Link
              href={href(locale, "/experience/axodyn")}
              transitionTypes={["nav-forward"]}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium"
            >
              <span className="link-underline">{d.experienceSection.caseStudy}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ ["--reveal-delay" as string]: 120 }}>
            <div className="rounded-[1.5rem] border border-line bg-bg p-6 sm:p-8">
              <BeforeAfter locale={locale} />
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {axodyn.metrics.map((m) => (
                  <div key={m.value} className="flex flex-col">
                    <dt className="text-[12px] leading-snug text-muted">{m.label[locale]}</dt>
                    <dd className="order-first mb-1 text-xl font-medium tracking-tight tabular-nums">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>

        <article className="mt-16 grid gap-4 border-t border-line pt-8 md:grid-cols-12" data-reveal aria-labelledby="nowcode-h">
          <p className="eyebrow md:col-span-2">{d.experienceSection.secondary}</p>
          <div className="md:col-span-4">
            <h3 id="nowcode-h" className="text-xl font-medium tracking-tight">
              {nowcode.company}
            </h3>
            <p className="text-sm text-muted">
              {nowcode.role[locale]} · {nowcode.place[locale]} · {nowcode.period[locale]}
            </p>
          </div>
          <p className="text-[15px] leading-relaxed text-muted md:col-span-6">{nowcode.highlights[locale][1]}</p>
        </article>

        <Link href={href(locale, "/experience")} className="group mt-10 inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg">
          {d.experienceSection.all}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
