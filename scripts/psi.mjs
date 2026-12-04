// Lighthouse scores for a deployed URL via the public PageSpeed Insights API (Google runs Lighthouse).
// Usage: node scripts/psi.mjs https://hamzacherif.vercel.app/en [more urls...]
// Optional: PSI_KEY env var for a higher quota. Writes qa/lighthouse/psi-results.json.
import { mkdirSync, writeFileSync } from "node:fs";

const urls = process.argv.slice(2);
const cats = ["performance", "accessibility", "best-practices", "seo"];
const rows = [];
for (const url of urls) {
  for (const strategy of ["desktop", "mobile"]) {
    const q = new URLSearchParams({ url, strategy });
    cats.forEach((c) => q.append("category", c));
    if (process.env.PSI_KEY) q.set("key", process.env.PSI_KEY);
    let r;
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`);
      r = await res.json();
      if (r.lighthouseResult) break;
      await new Promise((ok) => setTimeout(ok, 5000));
    }
    if (!r?.lighthouseResult) {
      rows.push({ url, strategy, error: r?.error?.message ?? "no result" });
      continue;
    }
    const lh = r.lighthouseResult;
    const s = Object.fromEntries(cats.map((c) => [c, Math.round(lh.categories[c].score * 100)]));
    rows.push({ url: url.replace(/^https?:\/\/[^/]+/, ""), strategy, ...s, LCP: Math.round(lh.audits["largest-contentful-paint"].numericValue), CLS: +lh.audits["cumulative-layout-shift"].numericValue.toFixed(3), TBT: Math.round(lh.audits["total-blocking-time"].numericValue), lighthouse: lh.lighthouseVersion, fetched: lh.fetchTime });
  }
}
mkdirSync("qa/lighthouse", { recursive: true });
writeFileSync("qa/lighthouse/psi-results.json", JSON.stringify(rows, null, 2));
console.table(rows.map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== "lighthouse" && k !== "fetched"))));
