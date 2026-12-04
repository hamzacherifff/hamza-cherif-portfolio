import { isLocale, locales } from "@/i18n/config";
import { getProject, projects } from "@/content/projects";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Internship Hunter AI case study";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const p = getProject(slug) ?? projects[0]!;
  return ogCard({
    eyebrow: locale === "fr" ? "Étude de cas" : "Case study",
    title: p.title[locale],
    accent: p.tagline[locale],
    footer: locale === "fr" ? "447 offres · 122 job boards · benchmark sur 6 445 offres" : "447 internships · 122 job boards · 6,445-posting benchmark",
  });
}
