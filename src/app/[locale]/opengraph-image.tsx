import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Hamza Cherif, Data Science & AI engineering student";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const d = getDictionary(locale);
  return ogCard({ eyebrow: "Hamza Cherif", title: d.hero.titleA, accent: d.hero.titleB, footer: d.hero.meta });
}
