# Design system

Source of truth: `src/app/globals.css` (tokens) and `src/components/ui/*` (primitives).

## Art direction

**"Signal on dark paper."** An editorial page (warm off-black paper, generous margins, a serif italic
accent line) carrying technical signals (mono metadata, data marks, one signal-orange accent). It should
read like a well-typeset lab notebook that happens to run code.

Three directions were explored before choosing:

| Direction | Idea | Why not / why |
| --- | --- | --- |
| Editorial lab notebook | Cream paper, serif-led, footnotes everywhere | Beautiful but slow to scan for recruiters; weak on mobile. Kept its serif accent and footnote-style caveats. |
| **Signal / retrieval dark** (chosen) | Dark paper, Inter + mono metadata, orange signal, ranked lists | Matches the work (retrieval, ranking, evidence) and makes the signature search feel native. |
| Cartographic | Maps, routes, coordinates as the main motif | Strong for the international story, too narrow as a whole identity. Kept as the Journey section. |

## Identity

- **Monogram** (`src/components/ui/Monogram.tsx`, `src/app/icon.svg`): an open ring (C) around an H whose
  crossbar exits through the gap to an accent dot: *input → process → visible output*. Works at 16 px.
- **Favicon / Apple icon / OG images**: generated from the same geometry (`icon.svg`, `apple-icon.tsx`,
  `opengraph-image.tsx`, `src/lib/og.tsx`).

## Colour

Light is designed, not inverted. All text pairs meet WCAG 2.2 AA (verified by axe in both themes on every page).

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#0e0e0d` | `#f4f1ea` | page |
| `--bg-raised` | `#161614` | `#fbf9f4` | cards, dialogs |
| `--bg-sunken` | `#0a0a09` | `#ebe7dd` | wells, tracks |
| `--line` / `--line-strong` | `#2a2926` / `#44423d` | `#d9d3c6` / `#b9b2a2` | rules, borders |
| `--fg` | `#eeebe4` | `#151412` | body text |
| `--fg-muted` | `#a8a49a` | `#57534a` | secondary text |
| `--fg-faint` | `#8a867d` | `#6b665c` | metadata (still AA) |
| `--accent` | `#ff7a3d` | `#b83c0b` | one signal per view: CTA, live state, the current item |
| `--data-1..4` | orange / steel / sand / grey | darker equivalents | chart families: full engine, lexical, hybrid, baseline |

Rules: the accent is never the only carrier of meaning (status uses shape + label: ● done, ◉ now, ○ upcoming,
◌ pending); charts always have a table alternative.

## Typography

| Role | Face | Notes |
| --- | --- | --- |
| Display + UI | Inter (variable) | tight tracking (−0.035 to −0.045em) at display sizes |
| Accent line | Instrument Serif italic | one phrase per section at most ("that show their work.") |
| Metadata, numbers, code | JetBrains Mono | eyebrows, dates, scores, BM25 terms |

Fluid display sizes use `clamp()`; body copy is 15–17.5 px with 1.6–1.7 line height and a 38–42 rem measure.

## Layout

`.wrap` = max 76 rem content with responsive gutters; 12-column grid from `md`. Grid children get
`min-width: 0` globally so wide SVGs scroll inside their own container instead of the page.
Sections are numbered (`01 · Search my work`) so the page reads like a document with a table of contents.

## Components (selection)

`StatusBadge`/`StatusMark`, `TiltCard`, `Parallax`, `BeforeAfter`, `ResearchDiagram`, `ExternalLink`
(adds the "opens in new tab" text for screen readers), `SectionHead`, `Timeline`, `ArchitectureDiagram`,
`RankingDemo`, `BenchmarkChart`, `Gallery`, `WorkflowDiagram`, `EvidenceSearch`, `JourneyMap`,
`CommandPalette`.

## Accessibility contract

- Visible focus rings on every interactive element; skip link; one `h1` per page; landmarks.
- Every interactive diagram has a keyboard path (radio groups / tablists) and a text equivalent.
- No information by colour alone; no motion required to understand anything.
- Tested: axe (WCAG 2.0/2.1/2.2 A+AA tags) on 16 pages × 2 themes, keyboard e2e for menu and palette.
