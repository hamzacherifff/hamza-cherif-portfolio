# Motion system

Motion explains state changes; it never gates content. Everything respects `prefers-reduced-motion`
and decorative loops pause when offscreen or when the tab is hidden.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances, reveals, hovers |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | morphs, theme reveal |
| `--dur-1` | 120 ms | press, colour |
| `--dur-2` | 220 ms | small UI (palette, menu) |
| `--dur-3` | 420 ms | page transitions, list re-rank |
| `--dur-4` | 700 ms | hero entrance, mask reveal |

## Inventory

| Motion | Where | Implementation |
| --- | --- | --- |
| Page transitions | every route | React `<ViewTransition enter="page-enter" exit="page-exit">` in `components/Page.tsx`; the header has its own `view-transition-name` so it stays still |
| Shared-element morph | IH screenshot: home / work → case study | `<ViewTransition name="ih-shot" share="morph">` |
| Directional nav | links with `transitionTypes={["nav-forward"]}` | CSS keyed on the transition type |
| Entrance | hero, page headers | `.enter` with `--d` delay (ms), staggered 80 ms |
| Mask reveal | portraits | `.mask-enter` (clip-path inset) |
| Scroll reveal | `[data-reveal]` | one shared IntersectionObserver (`components/Reveal.tsx`), sets `data-shown` once |
| Parallax | portraits | `components/ui/Parallax.tsx`, transform only, rAF-throttled, disabled for reduced motion |
| Tilt | featured screenshot cards | `components/ui/TiltCard.tsx`, pointer-only (not touch), CSS variables, light sheen |
| Re-rank | evidence search, ranking demo | `motion/react` `layout` animations on list items |
| Theme reveal | theme toggle | circular `clip-path` view transition from the button (`--tx/--ty/--tr`) |
| Technical loops | architecture edges (`.flow` dashes), live pulse (`.pulse-ring`) | CSS animations paused via `[data-loop]` when offscreen/hidden |
| Animated icons | arrows nudging on hover, theme icon rotation | CSS transforms |

## Rules

1. No scroll-jacking or smooth-scroll libraries; native scroll only.
2. Animate `transform`, `opacity`, `clip-path` only (no layout properties) to keep CLS at 0.
3. Content is visible without JS: the `.js` class (set by the boot script) is what hides reveal targets.
4. Reduced motion: all durations collapse to 1 ms, loops stop, view-transition animations are removed,
   reveals show immediately. Covered by an e2e test.
5. One motion focal point per viewport.
