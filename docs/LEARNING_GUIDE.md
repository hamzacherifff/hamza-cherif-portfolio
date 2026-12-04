# Learning guide

How this site works, written so you (Hamza) can explain every part in an interview and change it yourself.
Each section: the idea, where it lives, and an exercise. Start the dev server with `npm run dev` (port 3000).

## 1. How a page is built

**Idea.** Next.js App Router maps folders to URLs. `src/app/[locale]/about/page.tsx` → `/en/about` and
`/fr/about`. `[locale]` is a dynamic segment; `generateStaticParams` in the layout lists `en` and `fr`, so
both are rendered to static HTML at build time. Server components (no `"use client"`) run only at build;
client components ship JS for interactivity.

**Exercise.** Add a new key `hero.test: "Hello"` to `src/i18n/en.ts` only and run `npm run typecheck`.
It fails: `fr.ts` is typed as `Dictionary` (= `typeof en`), so a missing translation is a compile error.
Add it to `fr.ts`, then remove both.

## 2. Content as data

**Idea.** Facts live once in `src/content/*.ts` with `{ en, fr }` strings. Pages only render.
**Exercise.** Change `imperialAdmission` in `education.ts` to `"admitted"` and look at `/en/about`. Then run
`npm test`. Revert. Read `tests/unit/content.test.ts` to see how invariants protect public claims.

## 3. BM25, the signature search

**Idea.** For each query term *t* and document *d*:
`score += idf(t) · tf·(k1+1) / (tf + k1·(1 − b + b·|d|/avgdl))`, with `idf = ln(1 + (N − df + 0.5)/(df + 0.5))`.
`k1` controls how fast repeated words saturate; `b` how much long documents are penalised.
Code: `src/lib/bm25.ts` (≈140 lines). UI: `src/components/home/EvidenceSearch.tsx`.

**Exercises.**
1. In a Node REPL (`npx tsx`), import `buildIndex`/`search`, index three sentences, and check that a word
   appearing in every document has a small idf.
2. Set `K1 = 0` temporarily: what happens to term frequency? (It stops mattering: binary matching.)
3. Add a synonym to the canonical map in `bm25.ts` so that "AI" also matches "artificial intelligence".

## 4. The ranking demo

**Idea.** A weighted average of components in [0, 1]; unknown components are *removed* from both numerator
and denominator (not counted as 0); a hard eligibility issue caps the score at 40.
Code: `src/lib/matching.ts`. Tests: `tests/unit/matching.test.ts`.
**Exercise.** Change the eligibility weight to 0.4 and renormalise the others; which posting moves most for
the ML persona? Why does the cap matter more than the weight for ineligible postings?

## 5. Internationalisation

**Idea.** The locale is in the URL (good for SEO and sharing). `src/proxy.ts` redirects `/about` to
`/en/about` or `/fr/about` using the `hc-locale` cookie, then the `Accept-Language` header.
`pageMetadata()` in `src/lib/seo.ts` adds `hreflang` alternates so Google knows the pages are translations.
**Exercise.** `curl -I http://localhost:3000/about -H "Accept-Language: fr"`: what status and Location?

## 6. Dark/light without flash

**Idea.** A tiny inline script in `<head>` runs before the page paints and sets `data-theme`. CSS variables
in `globals.css` change with it. React reads the attribute with `useSyncExternalStore` (it is "external state").
**Exercise.** Remove the script, reload in light mode, and watch the flash. Put it back.

## 7. Motion and accessibility

**Idea.** Animations use `transform`/`opacity` only; `prefers-reduced-motion` collapses them; loops pause
offscreen. Every chart has a table; status is shape + text, never colour alone.
**Exercise.** In Chrome DevTools → Rendering, emulate "prefers-reduced-motion: reduce" and browse.
Run `npx playwright test tests/e2e/a11y.spec.ts` and read one axe rule you did not know.

## 8. Tests and CI

- `npm test`: unit tests (Vitest).
- `npm run build && npm run test:e2e`: Playwright starts the production server and runs smoke, feature,
  responsive and accessibility tests in desktop and mobile Chrome.
- `python scripts/check-privacy.py`: fails if a phone number, secret or EXIF could be published.
- `.github/workflows/ci.yml` runs all of it on every push.
**Exercise.** Break something on purpose (remove an `alt`), run the a11y test, read the failure, fix it.

## 9. Deploying

Read [DEPLOYMENT.md](DEPLOYMENT.md). Pushing to `main` deploys; a PR gets a preview URL.

## How-tos

| Task | Where |
| --- | --- |
| Change hero text | `src/i18n/en.ts` + `fr.ts` → `hero` |
| Add a project / post / experience | [ADDING_PROJECTS.md](ADDING_PROJECTS.md) |
| Change colours | `src/app/globals.css` tokens (check contrast with the a11y test) |
| Replace the CV | [ADDING_PROJECTS.md](ADDING_PROJECTS.md#update-the-cv) |
| Update a verified number | `src/content/projects.ts` (`metrics[].context` must say when/how) and bump `CONTENT_VERIFIED` in `src/lib/site.ts` |

## Interview talking points

1. *Why BM25 on a portfolio?* It is the same retrieval idea as my flagship project, it runs locally, and
   every score can be explained term by term, which is the theme of my work.
2. *Why not embeddings in the demo?* My own benchmark showed no significant gain over BM25 on NDCG@10, and
   lexical scores are explainable.
3. *How do you avoid overclaiming?* Every number has a date and a method; caveats sit next to charts; tests
   block wording like "admitted" or "certified" until true.
