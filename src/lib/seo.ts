import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { profile } from "@/content/profile";
import { absolute, CONTENT_VERIFIED, href, SITE_LAUNCHED, SITE_URL } from "./site";

/** "About" → "About · Hamza Cherif"; titles that already carry the name are left alone. */
export function withName(title: string): string {
  return title.includes(profile.name) ? title : `${title} · ${profile.name}`;
}

/**
 * Per-page metadata: canonical URL, hreflang alternates (en, fr, x-default), Open Graph and Twitter.
 * Pages without their own opengraph-image fall back to the locale card.
 */
export function pageMetadata(locale: Locale, path: string, title: string, description: string, image?: string): Metadata {
  const url = absolute(href(locale, path));
  const languages = Object.fromEntries(locales.map((l) => [l, absolute(href(l, path))]));
  const social = withName(title);
  const img = image ?? absolute(`/${locale}/opengraph-image`);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": absolute(href("en", path)) } },
    openGraph: {
      type: path === "" || path === "/about" ? "profile" : "website",
      url,
      title: social,
      description,
      siteName: `${profile.name} · Portfolio`,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      images: [{ url: img, width: 1200, height: 630, alt: social }],
      ...(path === "" || path === "/about" ? { firstName: profile.givenName, lastName: profile.familyName } : {}),
    },
    twitter: { card: "summary_large_image", title: social, description, images: [img] },
  };
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The Person, stated with established facts only. The pending Imperial College nomination and the
 * pending McKinsey Forward certificate are deliberately absent (see CLAUDE.md).
 */
export function person(locale: Locale) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.role[locale],
    description: getDictionary(locale).meta.homeDescription,
    url: absolute(href(locale)),
    image: { "@type": "ImageObject", url: absolute("/images/headshot.jpg"), caption: profile.name },
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    affiliation: { "@type": "CollegeOrUniversity", name: profile.school, url: "https://imt-nord-europe.fr" },
    homeLocation: { "@type": "Place", name: profile.location[locale] },
    knowsLanguage: ["ar", "fr", "en", "es", "it"],
    knowsAbout: ["Machine learning", "Information retrieval", "Data pipelines", "Business process automation", "Monte Carlo methods"],
  };
}

/** Site-wide graph (every page): Person + WebSite. */
export function siteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(locale),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: profile.name,
        alternateName: [`${profile.name} · Portfolio`, `${profile.name} Portfolio`],
        inLanguage: ["en", "fr"],
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
    ],
  };
}

/** ProfilePage for the pages about the person (home and about). mainEntity is the same Person (@id). */
export function profilePageJsonLd(locale: Locale, path: "" | "/about", name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${absolute(href(locale, path))}#profilepage`,
    url: absolute(href(locale, path)),
    name,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    dateCreated: `${SITE_LAUNCHED}T00:00:00+01:00`, // Google expects a full ISO 8601 date-time with zone (Paris)
    dateModified: `${CONTENT_VERIFIED}T00:00:00+01:00`,
    mainEntity: person(locale),
  };
}
