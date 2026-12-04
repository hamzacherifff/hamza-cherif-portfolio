import { locales } from "@/i18n/config";
import { ogSize, sectionCard } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "AXODYN case study by Hamza Cherif";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function Image({ params }: { params: Promise<{ locale: string }> }) {
  return sectionCard(params, "axodyn");
}
