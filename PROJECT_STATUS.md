# Project status

_Last updated: 2026-12-04_

## Done

- Reference analysis (murte.dev) → `docs/REFERENCE_ANALYSIS.md`
- Identity: monogram, favicon, Apple icon, OG images, colour/type/motion tokens
- Pages (EN + FR): home, work, Internship Hunter AI case study, experience + timeline, AXODYN case study, research, about, contact, localized 404, global 404; writing infrastructure (routes appear with the first post)
- Signature: "Search my work" (client-side BM25 with explanations, lenses)
- IH case study: interactive architecture, scoring demo (synthetic data), benchmark chart + table + caveats, decisions, gallery, limitations
- Dark / light / system theme without flash; command palette (Ctrl/Cmd + K); view transitions; reduced motion
- Redacted CVs (phone removed irreversibly, one page each), EXIF-stripped images
- SEO: canonical + hreflang, sitemap, robots, JSON-LD Person/WebSite (no Imperial claim), OG images
- Tests: 32 unit, 96 e2e (smoke, features, responsive 320–1920, axe WCAG 2.2 AA tags in both themes, desktop + mobile)
- Privacy gate script; Gitleaks + full test suite in CI
- SEO for name queries: ProfilePage + Person + WebSite JSON-LD, per-section OG cards, favicon.ico + manifest icons, robots meta, host redirects ready for a custom domain, `tests/e2e/seo.spec.ts` crawl check (see `docs/SEO_GUIDE.md`)
- Home refinements (2026-12-04): Lille local time rendered only once known in the browser (no `--:--` in static HTML, updates on the minute); hero CTA order "Download résumé" (primary) → flagship project (outline) → search (text link); plain-language line above the research summary; journey map with line-art coastline (`public/images/journey-land.svg`, Natural Earth public domain, `npm run make:map`), animated routes for the selected place, pulsing selected dot
- CV ↔ site check (2026-12-04): no difference in figures, dates or experiences; only wording nuances (see `docs/CONTENT_INVENTORY.md`)
- Professional e-mail (2026-12-04): `contact@hamzacherif.com` on Zoho Mail Forever Free (EU), aliases `hc@` and `hello@`; MX, SPF, DKIM 2048-bit, DMARC `p=none`; tested end to end (SPF/DKIM/DMARC pass at Gmail, inbox). The site shows this address everywhere (footer, contact, palette, copy button, JSON-LD) via `profile.email`. See `EMAIL_SETUP.md`
- Docs: README, CLAUDE.md, architecture, design system, motion, adding content, deployment, security, content inventory, learning guide, design review

## Quality results (local, 2026-12-04)

| Check | Result |
| --- | --- |
| `tsc --noEmit` | 0 errors |
| ESLint | 0 errors, 0 warnings |
| Vitest | 40 / 40 passed |
| Playwright (desktop + mobile) | 115 / 115 passed |
| Privacy check | passed |
| Lighthouse | measured on production via PageSpeed Insights, see below |

## Production (2026-12-04)

- Live: https://hamzacherif.com (Vercel Hobby project `hamzacherif`, deploys from `main`). `www.` and `hamzacherif.vercel.app` 308 → canonical
- Repo: https://github.com/hamzacherifff/hamza-cherif-portfolio (public, CI green: checks + gitleaks over full history)
- Production run of smoke + axe suites (`E2E_BASE_URL=https://hamzacherif.vercel.app`): 68 / 68 passed
- Search Console (2026-12-04): Domain property `hamzacherif.com` verified by DNS TXT; sitemap read OK (16 pages); indexing requested for `/en`, `/fr`, `/en/about`, `/fr/about`, `/en/work/internship-hunter-ai`, `/fr/work/internship-hunter-ai`
- Production SEO crawl on hamzacherif.com: 16/16 pages 200, self-canonical, en/fr/x-default, og:image 200, no noindex; smoke + axe 68/68
- Headers checked: `/` → 307 `/en`, CSP, X-Frame-Options DENY, HSTS (Vercel); canonical + sitemap use the production host

PageSpeed Insights (Lighthouse), Performance / Accessibility / Best practices / SEO:

| Page | Mobile | Desktop |
| --- | --- | --- |
| `/en` | 98 / 100 / 100 / 100 (an earlier run: 87, TBT 520 ms; scores vary by run) | 100 / 100 / 100 / 100 |
| `/fr` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/en/work/internship-hunter-ai` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The first mobile run reported NO_LCP because the hero heading and lead faded in from opacity 0; they now rise without fading.

## Waiting on the owner

0. Vercel asks for a billing address on the payment method (Dashboard → Settings → Billing). (GitHub profile Website and LinkedIn Contact info → Website (Portfolio) set to `https://hamzacherif.com` on 2026-12-04.)

1. Confirm the 🟡 items in `docs/CONTENT_INVENTORY.md`. Approve the CVs with `contact@hamzacherif.com` (prepared outside the repo) before `public/cv/` is replaced; enable 2FA on the Zoho account (see `EMAIL_SETUP.md`).
2. Decide on a licence (currently none granted).
3. When Imperial's decision arrives: set `imperialAdmission` in `src/content/education.ts`.
4. When the McKinsey certificate arrives: update `aboutPage.mckinseyStatus` (EN/FR) and the content test.

## Next ideas

- Bolder first-frame moment; replace `motion` with CSS to cut JS weight.
- First writing post (e.g. "Why BM25 beat embeddings on my benchmark").
- Human-labelled evaluation for IH, then update the case study.
