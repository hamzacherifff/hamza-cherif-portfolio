import { describe, expect, it } from "vitest";
import { pageMetadata, profilePageJsonLd, siteJsonLd, withName } from "@/lib/seo";
import { profile } from "@/content/profile";

const text = (v: unknown) => JSON.stringify(v);

describe("structured data", () => {
  for (const locale of ["en", "fr"] as const) {
    it(`${locale}: Person + WebSite graph with verified profiles`, () => {
      const ld = siteJsonLd(locale);
      const types = ld["@graph"].map((n) => n["@type"]);
      expect(types).toEqual(["Person", "WebSite"]);
      const person = ld["@graph"][0] as ReturnType<typeof siteJsonLd>["@graph"][0] & { sameAs: string[] };
      expect(person.sameAs).toEqual([profile.github, profile.linkedin]);
      expect(person.name).toBe("Hamza Cherif");
    });

    it(`${locale}: ProfilePage points at the same Person`, () => {
      const page = profilePageJsonLd(locale, "", "Hamza Cherif");
      expect(page["@type"]).toBe("ProfilePage");
      expect(page.mainEntity["@id"]).toBe(siteJsonLd(locale)["@graph"][0]!["@id"]);
      expect(page.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
    });

    it(`${locale}: no pending credential, no phone in structured data`, () => {
      const all = text(siteJsonLd(locale)) + text(profilePageJsonLd(locale, "/about", "x"));
      expect(all).not.toMatch(/imperial/i);
      expect(all).not.toMatch(/mckinsey/i);
      expect(all).not.toMatch(/telephone|\+33/i);
    });
  }
});

describe("page metadata", () => {
  it("adds the name to social titles once", () => {
    expect(withName("About")).toBe("About · Hamza Cherif");
    expect(withName("Hamza Cherif · Data Science")).toBe("Hamza Cherif · Data Science");
  });

  it("has canonical, en/fr/x-default alternates and an image", () => {
    const m = pageMetadata("fr", "/about", "À propos", "desc");
    expect(String(m.alternates?.canonical)).toMatch(/\/fr\/about$/);
    expect(Object.keys(m.alternates?.languages ?? {})).toEqual(["en", "fr", "x-default"]);
    expect(text(m.openGraph)).toContain("opengraph-image");
  });
});
