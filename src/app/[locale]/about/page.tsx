import Image from "next/image";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { education } from "@/content/education";
import { languages } from "@/content/profile";
import { pageMetadata, profilePageJsonLd, withName } from "@/lib/seo";
import { Page } from "@/components/Page";
import { StatusBadge, StatusMark } from "@/components/ui/Status";
import { Parallax } from "@/components/ui/Parallax";
import portrait from "../../../../public/images/portrait.jpg";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/about", d.meta.about.title, d.meta.about.description);
}

const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default async function About({ params }: Props) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale);
  const a = d.aboutPage;
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd(locale, "/about", withName(d.meta.about.title))) }} />
      <div className="wrap grid gap-12 pt-12 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow enter">{a.eyebrow}</p>
          <h1 className="enter mt-5 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance" style={{ ["--d" as string]: 80 }}>
            {a.title}
          </h1>
          <div className="prose-body mt-10 max-w-[38rem] text-[17.5px] leading-[1.7] text-muted">
            {a.story.map((p, i) => (
              <p key={i} className={`enter ${i === 0 ? "text-fg" : ""}`} style={{ ["--d" as string]: 180 + i * 80 }}>
                {p}
              </p>
            ))}
          </div>
          <p className="mt-6 max-w-[38rem] text-[14px] text-faint">{a.interests}</p>
        </div>
        <div className="lg:col-span-5">
          <figure className="mask-enter relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-[#c9c9c8] lg:sticky lg:top-24" style={{ ["--d" as string]: 120 }}>
            <Parallax amount={20} className="absolute inset-[-5%]">
              <Image src={portrait} alt={d.hero.portraitAlt} placeholder="blur" quality={85} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover object-[50%_30%]" priority />
            </Parallax>
          </figure>
        </div>
      </div>

      <section id="education" aria-labelledby="edu-h" className="wrap mt-28 scroll-mt-24">
        <h2 id="edu-h" className="eyebrow mb-6">
          {a.education}
        </h2>
        <ol className="border-t border-line">
          {education.map((e) => (
            <li key={e.id} className="grid gap-3 border-b border-line py-7 md:grid-cols-12" data-reveal>
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-muted">{e.period[locale]}</p>
                <StatusBadge kind={e.status} locale={locale} className="mt-3" />
              </div>
              <div className="md:col-span-5">
                <h3 className="text-xl font-medium tracking-tight">{e.school}</h3>
                <p className="text-muted">{e.degree[locale]}</p>
                <p className="text-[13px] text-faint">{e.place[locale]}</p>
              </div>
              <div className="md:col-span-4">
                {e.note && <p className={`text-[14px] ${e.status === "conditional" ? "rounded-lg border border-dashed border-line-strong p-3 text-fg" : "text-fg"}`}>{e.note[locale]}</p>}
                {e.details && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {e.details[locale].map((x) => (
                      <li key={x} className="rounded-full border border-line px-2.5 py-1 text-[12px] text-muted">
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="wrap mt-24 grid gap-16 lg:grid-cols-2">
        <section id="languages" aria-labelledby="lang-h" className="scroll-mt-24" data-reveal>
          <h2 id="lang-h" className="eyebrow mb-6">
            {a.languages}
          </h2>
          <ul className="flex flex-col gap-5">
            {languages.map((l) => (
              <li key={l.name.en} className="grid grid-cols-[7rem_1fr] items-center gap-4">
                <span className="font-medium">{l.name[locale]}</span>
                <div>
                  <div className="flex gap-1" aria-hidden>
                    {CEFR.map((lv, i) => (
                      <span key={lv} className={`h-1.5 flex-1 rounded-full ${l.cefr === "native" || i <= (l.cefr as number) ? "bg-fg" : "bg-sunken"}`} />
                    ))}
                  </div>
                  <p className="mt-1.5 font-mono text-[11.5px] text-muted">
                    {l.level[locale]}
                    {l.note ? ` · ${l.note[locale]}` : ""}
                    {typeof l.cefr === "number" ? ` · ${a.cefr}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-col gap-12">
          <section id="development" aria-labelledby="dev-h" className="scroll-mt-24" data-reveal>
            <h2 id="dev-h" className="eyebrow mb-4">
              {a.development}
            </h2>
            <p className="font-medium">{a.mckinsey}</p>
            <p className="mt-1 flex items-center gap-2 text-[14px] text-muted">
              <StatusMark kind="pending" />
              {a.mckinseyStatus}
            </p>
          </section>
          <section id="beyond" aria-labelledby="beyond-h" className="scroll-mt-24" data-reveal>
            <h2 id="beyond-h" className="eyebrow mb-4">
              {a.beyond}
            </h2>
            <dl className="flex flex-col gap-4">
              <div>
                <dt className="font-medium">{a.volunteering}</dt>
                <dd className="text-[14px] text-muted">{a.volunteeringBody}</dd>
              </div>
              <div>
                <dt className="font-medium">{a.swimming}</dt>
                <dd className="text-[14px] text-muted">{a.swimmingBody}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </Page>
  );
}
