# CLAUDE.md

Guidance for AI assistants working in this repository. Read `AGENTS.md` too (Next.js 16 notes: check
`node_modules/next/dist/docs/` before using an API; `middleware` is now `proxy`).

## Non-negotiables

- **Never publish the phone number**, address, date of birth, IDs, transcripts or private messages.
  `python scripts/check-privacy.py` must pass before any commit that touches `public/` or content.
- **No invented facts.** Every claim must trace to `docs/CONTENT_INVENTORY.md`. New numbers need a date and method.
- Imperial College stays **"admission pending"** until `imperialAdmission` changes; McKinsey Forward is
  **"certificate pending"**; never present either as obtained. Not in SEO/JSON-LD.
- Do not add PatternPulse, Meat Grill, Kalisept, or unfinished future projects.
- AXODYN: no employee names, client data or internal screenshots.
- Internship Hunter AI: disclose AI-assisted development; do not touch its repositories or deployment;
  never copy from the private Internship Hunter repository.
- No paid services, no domain purchase, no analytics/trackers. No licence grant without the owner's approval.
- Git identity is local to this repo (GitHub no-reply address); do not change global git config.

## Where things are

Content `src/content/` · UI strings `src/i18n/{en,fr}.ts` (FR typed against EN) · pages `src/app/[locale]/` ·
components `src/components/{home,case,ui}` · BM25 `src/lib/bm25.ts` · scoring demo `src/lib/matching.ts`.

## Before you finish a change

```bash
npm run typecheck && npm run lint && npm test && npm run build && npm run test:e2e && npm run check:privacy
```
Update `PROJECT_STATUS.md` and, if content changed, `docs/CONTENT_INVENTORY.md`.
