// Usage: node scripts/shots.mjs <base> <outdir> <width> <height> <theme> <reduce> <paths...>
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
const [base, outdir, w, h, theme, reduce, ...paths] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, colorScheme: theme, reducedMotion: reduce === "1" ? "reduce" : "no-preference" });
const report = [];
for (const p of paths) {
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  await page.goto(base + p, { waitUntil: "networkidle", timeout: 120000 });
  const H = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(90); }
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(1500);
  const name = (p.replace(/\//g, "_") || "root") + `-${w}-${theme}.png`;
  await page.screenshot({ path: `${outdir}/${name}`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  report.push({ p, name, H, overflow, errors });
  await page.close();
}
console.log(JSON.stringify(report, null, 1));
await browser.close();
