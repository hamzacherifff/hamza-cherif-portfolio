import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { profile } from "@/content/profile";
import { absolute, href } from "./site";

/** Per-page metadata with canonical URL, hreflang alternates and Open Graph. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string, image?: string): Metadata {
  const url = absolute(href(locale, path));
  const languages = Object.fromEntries(locales.map((l) => [l === "en" ? "en" : "fr", absolute(href(l, path))]));
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": absolute(href("en", path)) } },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: profile.name,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

/**
 * Person + WebSite structured data. Only established facts: the pending Imperial College
 * nomination is deliberately NOT listed as an affiliation.
 */
export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${absolute("/")}#person`,
        name: profile.name,
        givenName: profile.givenName,
        familyName: profile.familyName,
        jobTitle: profile.role[locale],
        email: `mailto:${profile.email}`,
        url: absolute(href(locale)),
        image: absolute("/images/headshot.jpg"),
        sameAs: [profile.github, profile.linkedin],
        affiliation: { "@type": "CollegeOrUniversity", name: "IMT Nord Europe", url: "https://imt-nord-europe.fr" },
        alumniOf: undefined,
        address: { "@type": "PostalAddress", addressLocality: "Lille", addressCountry: "FR" },
        knowsLanguage: ["ar", "fr", "en", "es", "it"],
        knowsAbout: ["Machine learning", "Information retrieval", "Data pipelines", "Business process automation", "Monte Carlo methods"],
      },
      {
        "@type": "WebSite",
        "@id": `${absolute("/")}#website`,
        url: absolute(href(locale)),
        name: profile.name,
        inLanguage: locale,
        author: { "@id": `${absolute("/")}#person` },
      },
    ],
  };
}
