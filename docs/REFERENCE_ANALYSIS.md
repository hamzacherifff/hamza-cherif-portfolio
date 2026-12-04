# Reference analysis: murte.dev

Analysed on 2026-12-04 in a real browser (Chrome, desktop) at <https://murte.dev/fr/> and its detail pages.
Inspiration only: no code, copy, art or layout was reused. Each observation is marked **verified** (seen
or measured) or **assumed** (inferred, not confirmed).

## What the reference does well

| Area | Observation | Status |
| --- | --- | --- |
| First impression | The name is drawn as pixel art on `<canvas>` (6 canvases) and assembles on load. Memorable, playful, instantly "a developer's site". | verified |
| Metaphor | Navigation anchors follow a game theme (`#worlds`, `#quests`, `#devlog`, `#inventory`). Consistent personality. | verified |
| Availability | A "Disponible" pill and an experience banner "Stage dès avril 2027" make the ask obvious. | verified |
| Local time | The About block shows a live local-time card. Small human touch. | verified |
| Projects | One featured project (SnipeAgent), then a list; detail pages follow Contexte / Réalisations / Défi technique / Résultats / Stack. Clear and repeatable. | verified |
| Footer | Pixel landscape illustration closes the page with character. | verified |
| Stack | Vite + TypeScript, a single JS bundle (~411 KB transferred on the experience page), Geist font, DOMContentLoaded ~210 ms locally measured. | verified |
| Motion | Lenis smooth scrolling (`html.lenis`). Reduced-motion CSS is present. | verified |
| Languages | FR/EN switch. On `/en/` the navigation still showed French labels in my session (possibly a persisted preference). | verified (cause assumed) |
| Theme | No theme toggle found: light only. | verified |

## Where it leaves room

1. **Skills as logo chips.** They show tools, not evidence of using them. → Here every skill links to the concrete work behind it, and says so when there is none ("no public evidence").
2. **Claims without method.** Results sections state outcomes without how they were measured. → Here every number has a date, a source and a caveat; benchmark charts carry their limitations inline.
3. **Smooth-scroll hijack.** Lenis changes native scrolling feel and costs JS. → Native scroll here, with view transitions and IntersectionObserver reveals instead.
4. **No dark/light choice.** → Dark, light and system, no flash, with a circular reveal.
5. **Signature is visual, not functional.** The pixel name is delightful but says little about the person's work. → The signature here is *functional*: a live BM25 search over the portfolio using the same formula as the flagship project, explaining which words carried each result.
6. **Language consistency.** → Locale is part of every URL, `hreflang` alternates are emitted, the switch keeps the current page and anchor, and the CV changes with the language.

## Decisions taken from the analysis

- Keep: a clear availability signal, a featured project with a repeatable case-study structure, a human detail (local time), a strong footer.
- Avoid: copying the game metaphor or pixel aesthetic; scroll hijacking; logo-chip skills.
- Distinguish: editorial dark paper + signal-orange identity, functional signature interaction, evidence-first content, verified numbers with provenance.

See [FINAL_DESIGN_REVIEW.md](FINAL_DESIGN_REVIEW.md) for the scored comparison.
