# Hamza Cherif: portfolio

Personal site of Hamza Cherif, engineering student in Data Science & AI (IMT Nord Europe).
**Live:** <https://hamzacherif.vercel.app> · English and French · dark and light.

The site is built around one idea: **systems that show their work.** Its signature is *Search my work*,
a BM25 search over everything on the site that runs in your browser with the same formula and parameters
as the lexical stage of [Internship Hunter AI](https://github.com/hamzacherifff/internship-hunter-ai), and shows
which of your words carried each result.

## Highlights

- Evidence-first content: every skill links to where it was used; every number has a date, a source and a caveat.
- Internship Hunter AI case study with an interactive architecture diagram, a scoring demo on synthetic
  postings, and benchmark charts with a data-table alternative.
- AXODYN case study (business + technical) without confidential data.
- Bilingual routing with `hreflang`, remembered language, matching CV per language (phone number irreversibly redacted).
- WCAG 2.2 AA checked with axe on every page in both themes; reduced-motion support; no tracking.

## Run locally

```bash
npm ci
npm run dev            # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run typecheck` | route types + `tsc --noEmit` |
| `npm run lint` | ESLint (Next + React Compiler rules) |
| `npm test` | unit tests (BM25, scoring rule, i18n parity, content invariants) |
| `npm run build` | static production build (27 pages) |
| `npm run test:e2e` | Playwright: smoke, features, responsive 320–1920, axe a11y (desktop + mobile) |
| `npm run check:privacy` | fails on phone numbers, secrets, EXIF or multi-page CVs (needs Python + PyMuPDF + Pillow) |

## Documentation

[Architecture](docs/ARCHITECTURE.md) · [Design system](docs/DESIGN_SYSTEM.md) · [Motion](docs/MOTION_SYSTEM.md) ·
[Adding content](docs/ADDING_PROJECTS.md) · [Deployment](docs/DEPLOYMENT.md) · [SEO](docs/SEO_GUIDE.md) · [Security & privacy](docs/SECURITY.md) ·
[Content inventory](docs/CONTENT_INVENTORY.md) · [Learning guide](docs/LEARNING_GUIDE.md) ·
[Reference analysis](docs/REFERENCE_ANALYSIS.md) · [Design review](docs/FINAL_DESIGN_REVIEW.md) · [Status](PROJECT_STATUS.md)

## Rights

No open-source licence is granted at this time. The code is visible for review; the name, photographs,
CV and written content are not licensed for reuse. Internship Hunter AI itself is Apache-2.0 in its own repository.

Development used AI assistance (Claude Code), directed and reviewed by Hamza.
