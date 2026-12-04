// Usage: node scripts/shot.mjs <url> <out.png> [width] [height] [theme] [fullPage]
import { chromium } from "@playwright/test";
const [url, out, w = "1440", h = "900", theme = "dark", full = "0", reduce = "0"] = process.argv.slice(2);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, colorScheme: theme, reducedMotion: reduce === "1" ? "reduce" : "no-preference", deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
if (full === "1") {
  // reveal everything by scrolling through the page
  const H = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 500) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(1600);
}
else await page.waitForTimeout(1800);
await page.screenshot({ path: out, fullPage: full === "1" });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log(JSON.stringify({ out, overflow, errors: errors.slice(0, 5) }));
await browser.close();
