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
- Docs: README, CLAUDE.md, architecture, design system, motion, adding content, deployment, security, content inventory, learning guide, design review

## Quality results (local, 2026-12-04)

| Check | Result |
| --- | --- |
| `tsc --noEmit` | 0 errors |
| ESLint | 0 errors, 0 warnings |
| Vitest | 32 / 32 passed |
| Playwright (desktop + mobile) | 96 / 96 passed |
| Privacy check | passed |
| Lighthouse | measured on production via PageSpeed Insights, see below |

## Waiting on the owner

1. Confirm the public e-mail (`hamzacherif2005@gmail.com`) and the 🟡 items in `docs/CONTENT_INVENTORY.md`.
2. Decide on a licence (currently none granted).
3. When Imperial's decision arrives: set `imperialAdmission` in `src/content/education.ts`.
4. When the McKinsey certificate arrives: update `aboutPage.mckinseyStatus` (EN/FR) and the content test.

## Next ideas

- Bolder first-frame moment; replace `motion` with CSS to cut JS weight.
- First writing post (e.g. "Why BM25 beat embeddings on my benchmark").
- Human-labelled evaluation for IH, then update the case study.
