import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { projects } from "@/content/projects";
import { experiences } from "@/content/experience";
import { hasWriting, posts } from "@/content/writing";
import { absolute, CONTENT_VERIFIED } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    ...projects.map((p) => `/work/${p.slug}`),
    "/experience",
    ...experiences.filter((e) => e.caseStudy).map((e) => `/experience/${e.slug}`),
    "/research",
    "/about",
    "/contact",
    ...(hasWriting ? ["/writing", ...posts.map((p) => `/writing/${p.slug}`)] : []),
  ];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: absolute(`/${l}${p}`),
      lastModified: CONTENT_VERIFIED,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.startsWith("/work/") ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, absolute(`/${x}${p}`)])) },
    })),
  );
}
