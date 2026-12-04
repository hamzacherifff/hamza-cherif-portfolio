import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { Page } from "@/components/Page";
import { ContactBlock } from "@/components/home/ContactBlock";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata(locale, "/contact", d.meta.contact.title, d.meta.contact.description);
}

export default async function Contact({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <Page>
      <div className="wrap pt-12 md:pt-20">
        <div className="enter">
          <ContactBlock locale={locale} headingLevel={1} />
        </div>
      </div>
    </Page>
  );
}
