import { expect, test } from "@playwright/test";

test("language switch keeps the current page and is remembered", async ({ page, context }) => {
  await page.goto("/en/work/internship-hunter-ai");
  await page.getByRole("banner").getByRole("link", { name: /^FR/ }).click();
  await expect(page).toHaveURL(/\/fr\/work\/internship-hunter-ai$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === "hc-locale")?.value).toBe("fr");
  await page.goto("/about");
  await expect(page).toHaveURL(/\/fr\/about$/);
});

test("hreflang alternates are present", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute("href", /\/fr\/about$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
});

test("theme toggles, persists, and applies before first paint", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("banner").getByRole("button", { name: /theme|thème/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  // the boot script must set the theme before hydration: check the raw HTML response path
  await page.route("**/_next/static/**/*.js", (r) => r.abort());
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("system light preference is honoured when nothing is saved", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

for (const [lang, file] of [["en", "Hamza_Cherif_CV_EN.pdf"], ["fr", "Hamza_Cherif_CV_FR.pdf"]] as const) {
  test(`CV download (${lang}) serves the right PDF`, async ({ page, request }) => {
    await page.goto(`/${lang}`);
    const link = page.getByRole("banner").locator(`a[href$="${file}"]`).first();
    await expect(link).toHaveAttribute("download", /.*/);
    const res = await request.get(`/cv/${file}`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
    const body = await res.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  });
}

test("evidence search ranks live and explains terms", async ({ page }) => {
  await page.goto("/en");
  const input = page.locator("#evidence-q");
  await input.fill("volunteering children");
  const first = page.locator("#search ol > li, #search ul > li").filter({ hasText: /Volunteering/ }).first();
  await expect(first).toBeVisible();
  await input.fill("zzzqqq");
  await expect(page.locator("#evidence-status")).toContainText(/0|no/i);
});

test("ranking demo switches mode and caps ineligible postings", async ({ page }) => {
  await page.goto("/en/work/internship-hunter-ai");
  const demo = page.locator("section", { has: page.locator("#ranking") });
  await demo.scrollIntoViewIfNeeded();
  await demo.getByText("Full engine", { exact: true }).click();
  await expect(demo.getByText(/capped at 40/i).first()).toBeVisible();
  await demo.getByText("BM25 only", { exact: true }).click();
  await expect(demo.getByText(/capped at 40/i)).toHaveCount(0);
});

test("benchmark chart can switch to a data table", async ({ page }) => {
  await page.goto("/en/work/internship-hunter-ai");
  await page.getByRole("button", { name: /show as table/i }).click();
  await expect(page.getByRole("table")).toContainText("0.816");
});

test("command palette opens with Ctrl+K and navigates", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.type("research");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en\/research$/);
});

test("reduced motion disables decorative animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  // entrance animations collapse to 1ms so content appears immediately
  const duration = await page.locator(".enter").first().evaluate((el) => parseFloat(getComputedStyle(el).animationDuration));
  expect(duration).toBeLessThanOrEqual(0.001);
  await expect(page.locator("[data-reveal]").first()).toHaveCSS("opacity", "1");
});

test("Imperial College is shown as pending wherever it appears", async ({ page }) => {
  for (const path of ["/en/about", "/en/experience"]) {
    await page.goto(path);
    const blocks = page.locator("li", { hasText: "Imperial College" });
    const n = await blocks.count();
    for (let i = 0; i < n; i++) await expect(blocks.nth(i)).toContainText(/pending|conditional/i);
  }
});

test("internal links resolve and images load", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const start of ["/en", "/fr"]) {
    await page.goto(start);
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
    for (const h of hrefs) seen.add(h.split("#")[0]!);
  }
  for (const h of seen) {
    const res = await request.get(h);
    expect(res.status(), h).toBeLessThan(400);
  }
  for (const path of ["/en", "/en/work/internship-hunter-ai", "/en/about"]) {
    await page.goto(path);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    });
    const broken = await page.locator("img").evaluateAll((imgs) => imgs.filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0).map((i) => (i as HTMLImageElement).src));
    expect(broken, path).toEqual([]);
  }
});

test("seo files exist", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/fr/work/internship-hunter-ai");
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/en/opengraph-image")).headers()["content-type"]).toContain("image/png");
});
