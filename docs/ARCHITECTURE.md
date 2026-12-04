# Architecture

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) | Static generation per locale, file-based metadata (OG, sitemap, icons), view transitions via React 19 |
| UI | React 19 (`ViewTransition`), Tailwind CSS v4 (`@theme inline` over CSS variables) | Tokens live in CSS so dark/light switch without re-render |
| Motion | CSS + `motion/react` for layout re-ranking | Small, declarative; no scroll library |
| Icons | lucide-react + two hand-made brand SVGs | Tree-shaken |
| Tests | Vitest (unit), Playwright + axe-core (e2e, a11y) | Fast, real browser |
| Hosting | Vercel (Hobby, free) | Static output, edge proxy for locale redirect |

There is **no backend, database, analytics or tracking**. Every page is prerendered (27 HTML pages +
images); the only server code is `src/proxy.ts`, which redirects un-prefixed URLs to a locale.

## Request flow

```
visitor ── / or /about ──▶ proxy.ts ──307──▶ /{locale}/... (cookie hc-locale → Accept-Language → en)
visitor ── /en/... ───────▶ static HTML (generated at build) ──▶ hydrate client islands
```

## Folders

```
src/
  app/
    [locale]/              root layout (fonts, theme boot script, JSON-LD, header/footer, palette)
      page.tsx             home
      work/ work/[slug]/   project list + case study (+ per-project OG image)
      experience/ experience/axodyn/
      research/ about/ contact/ writing/ (writing renders only when posts exist)
      not-found.tsx        localized 404 for notFound()
    global-not-found.tsx   404 for URLs that match no route
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.tsx globals.css
  components/
    home/  case/  ui/      feature components; client components are marked "use client"
  content/                 typed content: the only place facts live
  i18n/                    en.ts (Dictionary type), fr.ts (typed against it), config.ts (locales, path switching)
  lib/                     bm25.ts, matching.ts, seo.ts, site.ts, og.tsx
  proxy.ts                 locale redirect (Next 16 name for middleware)
public/cv/                 redacted CV PDFs (EN, FR)
public/images/             portraits (EXIF-stripped), IH screenshots
scripts/                   redact_cv.py, check-privacy.py, screenshot + QA helpers, psi.mjs
tests/unit tests/e2e
```

## Data flow: content → pages

`src/content/*.ts` export typed objects with `L = { en, fr }` strings. Pages read them at build time.
UI strings live in `src/i18n/{en,fr}.ts`; `fr.ts` is typed as `Dictionary`, so a missing French key is a
compile error, and a unit test checks key parity and empty strings.

## Signature: "Search my work"

`components/home/EvidenceSearch.tsx` + `lib/bm25.ts`.

1. 16 evidence documents (`content/evidence.ts`) are tokenized in the browser: lowercase, accents
   stripped, EN+FR stopwords removed, plural suffix stripped, a small canonical map (e.g. `ml → machine learning`).
2. Okapi BM25 with k1 = 1.5, b = 0.75 and idf = ln(1 + (N − df + 0.5)/(df + 0.5)), the same formula and
   parameters as Internship Hunter AI's lexical stage.
3. Each result shows the per-term contribution, so the score explains itself. Lenses are preset queries.
4. Nothing is sent anywhere; the index is built from the page's own content.

## Ranking demo

`components/case/RankingDemo.tsx` + `lib/matching.ts`: a simplified replica of IH's scoring rule
(weights 0.35 relevance / 0.30 skills / 0.15 domain / 0.20 eligibility, unknown components excluded from
the average, hard eligibility issue caps at 40) over **synthetic** postings and personas. The case study
states what differs from production.

## Theme

An inline script in `<head>` sets `data-theme` from `localStorage.theme`, else the OS preference, before
first paint (no flash). `ThemeToggle` reads it through `useSyncExternalStore` and follows OS changes when
no choice is saved.

## i18n

Locale is the first URL segment; `generateStaticParams` emits both; `dynamicParams = false`.
`switchLocalePath` keeps the path (and the hash, client-side); the choice is stored in the `hc-locale`
cookie so `/` and un-prefixed links go to the remembered language. `pageMetadata()` emits canonical +
`hreflang` (en, fr, x-default).

## Security headers

Set in `next.config.ts`: CSP (production, `frame-ancestors 'none'`), X-Frame-Options, X-Content-Type-Options, Referrer-Policy,
Permissions-Policy. HSTS is added by Vercel on its domains. See [SECURITY.md](SECURITY.md).
