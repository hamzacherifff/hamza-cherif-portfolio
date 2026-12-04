# SEO guide

How the portfolio is set up to be found on Google for its owner's name, how to move it to a custom
domain, how to get it indexed, and what to maintain.

**What this guide does not promise:** a ranking. Google decides rankings. "Hamza Cherif" is a name
other people share, so the bare-name query is competitive. The more specific queries ("Hamza Cherif
IMT Nord Europe", "Hamza Cherif Internship Hunter AI", "Hamza Cherif portfolio") are the realistic
first wins, because only this site combines those terms. Everything here is ordinary, white-hat
practice: accurate content, clean technical signals, one consistent identity across profiles.

Not done here, on purpose: bought or swapped backlinks, keyword stuffing or hidden text, doorway
pages, fake reviews or ratings, and any credential that is not established (Imperial College stays
"admission pending" and McKinsey Forward "certificate pending"; neither appears in metadata or JSON-LD).

---

## 1. Domain options

**Decision:** `hamzacherif.com` was bought at Vercel on 2026-12-04 (renews 2027-12-04 at US$12.03).
The table below is the comparison that led to it.

Checked on 2026-12-04. Availability comes from each registry's RDAP. Prices come from the Vercel
registrar API (signed in), the Porkbun public pricing API, and cfdomainpricing.com, an unofficial
list of Cloudflare's at-cost prices. All prices are USD per year, excluding VAT.

| Domain | Available | Vercel (first year / renewal) | Porkbun | Cloudflare |
| --- | --- | --- | --- | --- |
| hamzacherif.com | yes | 12.03 / 12.03 | 11.81 / 11.81 | 10.46 / 10.46 |
| hamzacherif.dev | yes | 9.99 / 13.00 | 8.75 / 12.87 | 8.20 / 12.20 |
| hcherif.dev | yes | 9.99 / 13.00 | 8.75 / 12.87 | 8.20 / 12.20 |
| hamzacherif.ai | yes | 160 for the 2-year minimum (80 / year) | 82.70 / 82.70 | 80 / 80 (2-year minimum at the registry) |

**Recommendation:** `hamzacherif.com` at **Vercel**.

- **The name is exact.** A recruiter typing the name guesses `.com` first. `hcherif.dev` is shorter
  but does not match the full name.
- **The TLD does not affect ranking.** `.dev` and `.ai` are not ranked higher for tech or AI queries.
  `.ai` costs about seven times more for no search benefit.
- **Vercel's price difference is small.** It is about US$1.57 a year more than Cloudflare. In
  exchange, there's no nameserver change, DNS and HTTPS are automatic, and the bill sits in the
  same account. Cloudflare would mean moving DNS to Cloudflare, then pointing records at Vercel
  with Cloudflare's proxy turned off.
- **Optional second domain:** `hamzacherif.dev` (about US$13 a year), set to redirect to the `.com`,
  only to protect the name. It brings no SEO benefit.

Prices change. Re-check on the purchase screen, which shows the final price before you confirm.

## 2. What is implemented

Everything derives from one setting, `NEXT_PUBLIC_SITE_URL` (`src/lib/site.ts`).

| Signal | Where | Notes |
| --- | --- | --- |
| Canonical URL | `pageMetadata()` in `src/lib/seo.ts` | Self-referencing, absolute, per locale |
| hreflang | same | `en`, `fr`, `x-default` (English) on every page and in the sitemap |
| Titles | `src/i18n/{en,fr}.ts` → `meta` | Every title contains "Hamza Cherif" (template `%s · Hamza Cherif`) |
| Descriptions | same | Written per page, per language; mention IMT Nord Europe and Internship Hunter AI where true |
| Open Graph / Twitter | `pageMetadata()` + `opengraph-image.tsx` per section | 1200×630 PNG cards generated at build time |
| JSON-LD | `siteJsonLd()` on every page; `profilePageJsonLd()` on home and about | `Person` + `WebSite` (`alternateName` "Hamza Cherif · Portfolio") + `ProfilePage`; `SoftwareSourceCode` on the case study |
| `sameAs` | `profile.github`, `profile.linkedin` | Only profiles the owner controls |
| sitemap.xml | `src/app/sitemap.ts` | All 16 public pages with language alternates; `lastModified` = `CONTENT_VERIFIED` |
| robots.txt | `src/app/robots.ts` | Allow all, sitemap URL |
| robots meta | `[locale]/layout.tsx` | `index, follow, max-image-preview:large` |
| Icons | `src/app/icon.svg`, `favicon.ico` (16/32/48), `apple-icon`, `public/icons/*` | Regenerate with `npm run make:icons` |
| One host | `redirects()` in `next.config.ts` | With a custom domain: `hamzacherif.vercel.app` and the www/apex variant → 308 to canonical |
| Search Console tag | `GOOGLE_SITE_VERIFICATION` env var (optional) | The DNS TXT method (below) is preferred |

Per-deployment URLs (`hamzacherif-<id>-hamzacherifff.vercel.app`) sit behind Vercel's login
(Deployment Protection) and answer with `X-Robots-Tag: noindex`, checked on 2026-12-04. They never
compete with production.

Tests: `tests/unit/seo.test.ts` checks the structured data: same Person everywhere, verified
`sameAs`, no pending credential, no phone. `tests/e2e/seo.spec.ts` checks every page for status 200,
no noindex, self-canonical, hreflang, a title containing the name, a description, a reachable
og:image and JSON-LD. It also checks the sitemap, robots and icons.

## 3. Moving to the custom domain (done 2026-12-04; kept as the runbook)

1. **Buy** the domain at Vercel (Dashboard → Domains → search → buy) or in the project: Vercel
   project `hamzacherif` → Settings → Domains → Add → "Buy". Vercel then hosts its DNS. Nothing to
   configure at a registrar.
2. **Attach it to the project.** In Settings → Domains, add `hamzacherif.com` and `www.hamzacherif.com`.
   Make the apex the primary domain and set `www` to "Redirect to hamzacherif.com" (308).
3. **HTTPS** is issued automatically (Let's Encrypt) within a few minutes. Wait for "Valid Configuration".
4. **Switch the canonical.** Settings → Environment Variables → `NEXT_PUBLIC_SITE_URL` =
   `https://hamzacherif.com` (Production and Preview) → Deployments → Redeploy the latest production
   deployment. From then on, `hamzacherif.vercel.app/*` answers 308 → `hamzacherif.com/*`.
5. **A second domain** (e.g. `hamzacherif.dev`): add it to the project with "Redirect to hamzacherif.com".
6. **Update the public links:**
   - GitHub repo homepage: `gh repo edit hamzacherifff/hamza-cherif-portfolio --homepage https://hamzacherif.com`
   - `README.md` "Live" line, and the URL in `.github/workflows/ci.yml` (`NEXT_PUBLIC_SITE_URL`)
   - GitHub profile → Website field
   - LinkedIn → Contact info → Website (type "Portfolio"), and a Featured link
   - The Internship Hunter AI repository and deployment are **not** edited (owner's rule). If the
     owner later wants a "Built by" link there, they add it themselves.
7. **Verify** (section 5).

## 4. Google Search Console and indexing

**Status (2026-12-04):** Domain property verified (TXT record on Vercel DNS, keep it). Sitemap submitted and read
(16 pages). Indexing requested for the six URLs in step 4. Next: check Pages and Performance in a week.

1. Go to <https://search.google.com/search-console> → Add property → **Domain** → `hamzacherif.com`.
2. Google shows a TXT record like `google-site-verification=…`. Add it on Vercel:
   Dashboard → Domains → `hamzacherif.com` → DNS Records → Add → Type `TXT`, Name `@`, Value: the
   string. Or use the CLI: `npx vercel dns add hamzacherif.com @ TXT "google-site-verification=…"`.
   Click **Verify** (DNS can take a few minutes).
   A Domain property covers http/https, www and every subdomain.
3. **Sitemaps** → submit `https://hamzacherif.com/sitemap.xml`.
4. **URL inspection** → paste each URL → "Request indexing" (there is a small daily quota; these
   matter most):
   `/en`, `/fr`, `/en/about`, `/fr/about`, `/en/work/internship-hunter-ai`, `/fr/work/internship-hunter-ai`.
5. Optional: <https://www.bing.com/webmasters> → "Import from Google Search Console" (also feeds
   DuckDuckGo and Yahoo).
6. Optional, before buying: `hamzacherif.vercel.app` can be added as a **URL-prefix** property
   (HTML-tag method via `GOOGLE_SITE_VERIFICATION`) to watch indexing already now.

**Timeline to expect:** first pages are typically crawled within days; name queries settle over weeks.
"Discovered – currently not indexed" in the first weeks is normal for a new site.

## 5. Verification on production

```bash
# all public pages: 200, indexable, canonical, hreflang, og:image, JSON-LD; sitemap; robots; icons
E2E_BASE_URL=https://hamzacherif.com npx playwright test tests/e2e/seo.spec.ts --project=desktop
# redirects (after the domain switch)
curl -sI https://hamzacherif.vercel.app/en/about | grep -iE "^(HTTP|location)"   # 308 → https://hamzacherif.com/en/about
curl -sI https://www.hamzacherif.com/ | grep -iE "^(HTTP|location)"              # 308 → https://hamzacherif.com/
```

External checks: [Rich Results Test](https://search.google.com/test/rich-results) on `/en` and
`/en/about` (ProfilePage); [Schema validator](https://validator.schema.org/); a share preview by
pasting the URL into LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/).

## 6. Identity consistency (what actually helps name queries)

Search engines connect a name to a site through consistent, mutual signals:

- **Same name, photo and headline** on the site, GitHub and LinkedIn.
- **Links both ways.** The site links to GitHub and LinkedIn (`sameAs` plus visible links); both
  profiles link back to the site.
- **Specific, true phrases** that only you combine: "Data Science & AI engineering student at IMT
  Nord Europe", "Internship Hunter AI".
- **Legitimate mentions** over time: a school project page, a hackathon listing, a talk, a
  write-up on the site's Writing section. Earned, not bought.
- **The Writing section** (appears with the first post) gives the site new, indexable pages about
  your work. One good post beats ten thin ones.

## 7. Maintenance

| When | Do |
| --- | --- |
| Content changes | Update `CONTENT_VERIFIED` in `src/lib/site.ts` (feeds sitemap `lastModified` and ProfilePage `dateModified`) |
| New project or post | Add content → it is in the sitemap automatically → request indexing for its URL |
| Imperial / McKinsey status changes | Follow `LEARNING_GUIDE.md`; add to JSON-LD only once the status is established |
| Monthly | Search Console → Pages (indexing errors), Performance (queries), Enhancements (structured data) |
| Domain renewal | Vercel renews automatically if a card is on file; check the renewal date in Dashboard → Domains |
| After design changes | `npm run test:e2e` (includes `seo.spec.ts`); re-run PageSpeed on `/en` |
