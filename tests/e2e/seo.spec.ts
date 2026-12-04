import { expect, test } from "@playwright/test";
import { ALL } from "./pages";

/**
 * Crawlability and metadata for every public page. Works against production too:
 *   E2E_BASE_URL=https://<domain> npx playwright test tests/e2e/seo.spec.ts --project=desktop
 */
test.describe("indexable pages", () => {
  for (const path of ALL) {
    test(`${path} is indexable with complete metadata`, async ({ request }) => {
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status(), "served directly, no redirect").toBe(200);
      expect(res.headers()["x-robots-tag"] ?? "", "no noindex header").not.toMatch(/noindex/i);
      const html = await res.text();

      expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/i);
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      expect(canonical, "canonical").toBeTruthy();
      expect(new URL(canonical!).pathname, "self-canonical").toBe(path);

      for (const lang of ["en", "fr", "x-default"]) expect(html, `hreflang ${lang}`).toMatch(new RegExp(`hrefLang="${lang}"`));
      expect(html).toMatch(/<title>[^<]*Hamza Cherif[^<]*<\/title>/);
      expect(html).toMatch(/<meta name="description" content="[^"]{50,}"/);
      expect(html).toMatch(/<meta property="og:title" content="[^"]*Hamza Cherif/);

      const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
      expect(og, "og:image").toBeTruthy();
      const img = await request.get(new URL(og!).pathname + new URL(og!).search);
      expect(img.status(), og).toBe(200);
      expect(img.headers()["content-type"]).toContain("image/png");

      const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]!));
      expect(blocks.length, "JSON-LD").toBeGreaterThan(0);
      const types = JSON.stringify(blocks);
      expect(types).toContain('"Person"');
      if (/^\/(en|fr)(\/about)?$/.test(path)) expect(types).toContain('"ProfilePage"');
    });
  }
});

test("robots.txt allows crawling and lists the sitemap", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*\s+Allow: \//i);
  expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  expect(robots).toMatch(/Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);
});

test("sitemap lists every public page with alternates", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ALL) expect(xml, path).toMatch(new RegExp(`<loc>https?://[^<]+${path.replace(/\//g, "\/")}</loc>`));
  expect(xml).toContain('hreflang="fr"');
});

test("favicons and manifest icons are served", async ({ request }) => {
  for (const p of ["/favicon.ico", "/icon.svg", "/apple-icon", "/icons/icon-192.png", "/icons/icon-512.png", "/manifest.webmanifest"]) {
    expect((await request.get(p)).status(), p).toBe(200);
  }
});
