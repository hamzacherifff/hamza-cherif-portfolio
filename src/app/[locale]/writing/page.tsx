import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { hasWriting, posts } from "@/content/writing";
import { pageMetadata } from "@/lib/seo";
import { formatDate, href } from "@/lib/site";
import { Page } from "@/components/Page";

type Props = { params: Promise<{ locale: string }> };

const T = { en: { title: "Writing", intro: "Notes on what I build and learn." }, fr: { title: "Écrits", intro: "Notes sur ce que je construis et apprends." } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || !hasWriting) return {};
  return pageMetadata(locale, "/writing", T[locale].title, T[locale].intro);
}

export default async function Writing({ params }: Props) {
  if (!hasWriting) notFound();
  const locale = (await params).locale as Locale;
  return (
    <Page>
      <header className="wrap pt-12 md:pt-20">
        <h1 className="enter text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.045em]">{T[locale].title}</h1>
        <p className="enter mt-5 max-w-2xl text-[17px] text-muted">{T[locale].intro}</p>
      </header>
      <ol className="wrap mt-14 border-t border-line">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line py-6" data-reveal>
            <Link href={href(locale, `/writing/${p.slug}`)} className="group grid gap-2 md:grid-cols-12">
              <time className="font-mono text-xs text-muted md:col-span-3" dateTime={p.published}>
                {formatDate(p.published, locale)}
              </time>
              <span className="md:col-span-9">
                <span className="link-underline text-xl font-medium tracking-tight">{p.title[locale]}</span>
                <span className="mt-1 block text-[15px] text-muted">{p.summary[locale]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
