// Viewport (above-the-fold) captures of two sites at equal sizes, for the design review.
// Usage: node scripts/compare.mjs <outdir> <name=url>...
import { chromium } from "@playwright/test";
const [out, ...targets] = process.argv.slice(2);
const sizes = [[1440, 900], [390, 844]];
const b = await chromium.launch();
for (const t of targets) {
  const [name, url] = t.split("=");
  for (const [w, h] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: "dark" });
    const t0 = Date.now();
    await p.goto(url, { waitUntil: "networkidle" });
    await p.waitForTimeout(2500);
    const perf = await p.evaluate(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const res = performance.getEntriesByType("resource");
      const js = res.filter((r) => r.initiatorType === "script").reduce((s, r) => s + (r.transferSize || 0), 0);
      return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), jsKB: Math.round(js / 1024), requests: res.length };
    });
    await p.screenshot({ path: `${out}/${name}-${w}.png` });
    console.log(name, w, JSON.stringify(perf), Date.now() - t0, "ms");
    await p.close();
  }
}
await b.close();
