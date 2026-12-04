# Final design review

Comparison with the reference (<https://murte.dev/fr/>) on 2026-12-04, same viewports (1440×900 and 390×844),
same machine, headless Chromium. Reference captures were used for review only and are not published in this
repository. Scores are a **self-assessment** by the builder against an explicit rubric. Treat them as a
structured opinion, not a measurement. Measured facts are marked as such.

![Home, desktop, dark](screenshots/home-1440-dark.jpg)

## Rubric (weights sum to 100)

| Criterion | Weight | Reference | This site | Notes |
| --- | ---: | ---: | ---: | --- |
| First impression / memorability | 15 | **9** | 7 | The reference's giant pixel-art name is a stronger first frame. Here the first frame is calmer (slogan + portrait); the memorable moment is the search one scroll below. |
| Visual identity & originality | 10 | 8 | 8 | Both coherent. Here: monogram, editorial serif accent, signal orange, consistent across OG/favicon. |
| Typography & layout | 10 | 8 | 8 | Both strong. Here: numbered sections, mono metadata, consistent measure. |
| Signature interaction tied to the person | 10 | 6 | **9** | Reference: decorative. Here: functional BM25 search using the flagship project's own formula, with explanations. |
| Content depth & credibility | 15 | 7 | **9** | Here every number is dated with method and caveats; skills link to evidence; AI assistance disclosed. |
| Case-study quality | 10 | 7 | **9** | Architecture diagram, live scoring demo, benchmark with table + caveats, decisions, limitations. |
| Accessibility | 10 | 6 | **9** | Here: axe clean (WCAG 2.2 AA tags) on 16 pages × 2 themes, keyboard paths, reduced motion (**measured**). Reference not audited in depth. |
| Theming & i18n | 5 | 5 | **9** | Reference: light only; EN page showed FR nav in my session. Here: dark/light/system, URL locales, hreflang, per-language CV. |
| Performance & weight | 10 | **9** | 7 | **Measured** locally: reference home 52 KB JS, 9 requests; this site 270 KB JS, 44 requests (Next.js runtime + motion). Lighthouse on production in PROJECT_STATUS.md. |
| Mobile | 5 | 8 | 8 | Both clean; no horizontal overflow from 320 to 1920 px here (**tested**). |
| **Weighted total** | 100 | **7.5** | **8.4** | |

## Refinement passes made

1. **Overflow pass:** grid children with wide SVGs pushed the page at 320–390 px → global `min-width: 0` on grid children; architecture diagram scrolls inside its frame. Verified with automated overflow checks at 6 widths.
2. **Truth pass:** removed unverifiable phrases (response-time promises, "people kept using", an invented AXODYN lesson), corrected a benchmark caveat (two lower bounds are +0.00), rounded hydration-sensitive numbers.
3. **Accessibility pass:** fixed a `dl` structure, label-in-name mismatches on the language switch and a duplicate card link, and a 404 that fell back to an unstyled default page.
4. **Routing pass:** fixed the proxy matcher, which let un-prefixed paths such as `/about` skip the locale redirect.
5. **Label pass:** shortened chart labels that truncated into identical strings on mobile.

## Where the reference is still better, and what would close the gap

- **First frame:** a bolder hero moment (for example, the monogram assembling from ranked tokens) would raise memorability. Kept out for now to protect LCP and calm.
- **Weight:** dropping `motion` for CSS/View Transitions in the two list re-rank animations would save ~40–60 KB.
