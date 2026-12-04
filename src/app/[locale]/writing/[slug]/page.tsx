import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getPost, posts } from "@/content/writing";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/site";
import { Page } from "@/components/Page";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getPost(slug);
  if (!isLocale(locale) || !p) return {};
  return pageMetadata(locale, `/writing/${slug}`, p.title[locale], p.summary[locale]);
}

export default async function PostPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <Page>
      <article className="wrap max-w-[44rem] pt-12 md:pt-20">
        <time className="font-mono text-xs text-muted" dateTime={p.published}>
          {formatDate(p.published, locale)}
        </time>
        <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.04em]">{p.title[locale]}</h1>
        {p.aiAssisted && <p className="mt-3 font-mono text-xs text-faint">{locale === "fr" ? "Rédigé avec l’aide d’outils d’IA." : "Drafted with help from AI tools."}</p>}
        <div className="mt-10 flex flex-col gap-5 text-[17px] leading-[1.7]">
          {p.body.map((b, i) =>
            b.type === "p" ? (
              <p key={i}>{b.text[locale]}</p>
            ) : b.type === "h2" ? (
              <h2 key={i} className="mt-6 text-2xl font-medium tracking-tight">
                {b.text[locale]}
              </h2>
            ) : b.type === "code" ? (
              <pre key={i} className="overflow-x-auto rounded-xl border border-line bg-sunken p-4 font-mono text-[13px]">
                <code>{b.code}</code>
              </pre>
            ) : (
              <blockquote key={i} className="border-l-2 border-accent pl-4 text-muted">
                {b.text[locale]}
                {b.source && <footer className="mt-1 font-mono text-xs">{b.source}</footer>}
              </blockquote>
            ),
          )}
        </div>
      </article>
    </Page>
  );
}
