import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Lock } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getExperience } from "@/content/experience";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/site";
import { Page } from "@/components/Page";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { WorkflowDiagram } from "@/components/case/WorkflowDiagram";
import { ReadingProgress } from "@/components/case/ReadingProgress";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/experience/axodyn", d.meta.axodyn.title, d.meta.axodyn.description);
}

function Block({ n, title, children, id }: { n: string; title: string; children: React.ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12">
      <h2 id={id} className="text-2xl font-medium tracking-tight lg:col-span-4" data-reveal>
        <span className="mr-3 font-mono text-sm text-faint">{n}</span>
        {title}
      </h2>
      <div className="lg:col-span-8" data-reveal>
        {children}
      </div>
    </section>
  );
}

export default async function Axodyn({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  const a = d.axodyn;
  const x = getExperience("axodyn")!;

  return (
    <Page>
      <ReadingProgress label={d.a11y.readingProgress} />
      <header className="wrap pt-10 md:pt-14">
        <Link href={href(locale, "/experience")} transitionTypes={["nav-back"]} className="group inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg">
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
          {d.nav.experience}
        </Link>
        <p className="eyebrow enter mt-8">{a.eyebrow}</p>
        <h1 className="enter mt-5 max-w-5xl text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance" style={{ ["--d" as string]: 80 }}>
          {a.title}
        </h1>
        <p className="enter mt-6 max-w-2xl text-[17px] leading-relaxed text-muted" style={{ ["--d" as string]: 180 }}>
          {a.lead}
        </p>
        <p className="enter mt-6 flex max-w-2xl items-start gap-2 rounded-xl border border-dashed border-line p-3 text-[13px] text-muted" style={{ ["--d" as string]: 260 }}>
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {a.confidentiality}
        </p>
      </header>

      <div className="wrap mt-16 flex flex-col gap-16">
        <Block n="01" id="ax-problem" title={a.problem}>
          <p className="text-[16.5px] leading-relaxed text-muted">{a.problemBody}</p>
        </Block>

        <Block n="02" id="ax-tools" title={a.tools}>
          <ol className="grid gap-4 md:grid-cols-3">
            {[a.tool1, a.tool2, a.tool3].map((t, i) => (
              <li key={t.title} className="rounded-[1.25rem] border border-line bg-raised p-5">
                <p className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-medium tracking-tight">{t.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block n="03" id="ax-workflow" title={a.workflow}>
          <WorkflowDiagram locale={locale} />
        </Block>

        <Block n="04" id="ax-impact" title={a.impact}>
          <div className="rounded-[1.25rem] border border-line bg-bg p-6 sm:p-8">
            <BeforeAfter locale={locale} />
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{a.impactBody}</p>
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {x.metrics.map((m) => (
              <div key={m.value} className="flex flex-col border-t border-line pt-3">
                <dt className="text-[13px] text-muted">{m.label[locale]}</dt>
                <dd className="order-first text-2xl font-medium tracking-tight">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block n="05" id="ax-feedback" title={a.feedback}>
          <p className="text-[16.5px] leading-relaxed text-muted">{a.feedbackBody}</p>
        </Block>

        <Block n="06" id="ax-lessons" title={a.lessons}>
          <ul className="flex flex-col gap-3">
            {a.lessonsBody.map((t) => (
              <li key={t} className="display text-2xl leading-snug italic">
                “{t}”
              </li>
            ))}
          </ul>
        </Block>

        <Block n="07" id="ax-stack" title={a.stack}>
          <ul className="flex flex-wrap gap-1.5">
            {x.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[12px] text-muted">
                {s}
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </Page>
  );
}
