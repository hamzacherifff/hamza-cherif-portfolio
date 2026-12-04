# Adding content

All facts live in `src/content/`. Pages, sitemap, search index and command palette pick them up automatically.
After any change: `npm run typecheck && npm test && npm run build && npm run test:e2e`.

## Add a project

1. Put screenshots in `public/images/work/` (strip metadata first; see below). Prefer PNG/JPG ≥ 1600 px wide;
   Next/Image generates AVIF/WebP variants.
2. Add an entry to `projects` in `src/content/projects.ts`:

```ts
{
  slug: "my-project",                     // URL: /en/work/my-project
  title: { en: "My Project", fr: "Mon projet" },
  tagline: { en: "…", fr: "…" },
  summary: { en: "…", fr: "…" },
  category: { en: "Data · Web", fr: "Data · Web" },
  status: "live",                          // "live" | "archived" | …
  start: "2027-02", completed: "2027-03",
  live: "https://…", repo: "https://github.com/…",
  stack: ["Python", "…"],
  images: [{ src: "/images/work/x.png", width: 1600, height: 1000, alt: { en: "…", fr: "…" }, caption: { en: "…", fr: "…" } }],
  metrics: [{ value: "123", label: { en: "…", fr: "…" }, context: { en: "how and when it was measured", fr: "…" } }],
  limitations: { en: ["…"], fr: ["…"] },
  aiDisclosure: { en: "…", fr: "…" },      // required if AI tools were used
  // …see the Project type for every field
}
```

3. Add 1–3 evidence documents to `src/content/evidence.ts` (they feed "Search my work" and skills), and
   reference their ids from the relevant skills in `src/content/skills.ts`.
4. The work page switches from the single-feature layout to a grid automatically at two projects.
5. The case-study page currently renders the IH-specific sections (architecture, demo, benchmark). For a
   second project, either add optional fields to `Project` and render sections conditionally, or create a
   dedicated page like `experience/axodyn/page.tsx`.

**Rules:** every number needs a `context` that says how and when it was measured. No invented users,
metrics or results. Mark AI-assisted work.

## Add an experience

Add to `experiences` in `src/content/experience.ts`. Set `caseStudy: true` only if a page exists under
`app/[locale]/experience/<slug>/`.

## Add a post (writing)

Add to `posts` in `src/content/writing.ts` (typed blocks: `p`, `h2`, `code`, `quote`). The `/writing` routes
and sitemap entries appear only when at least one post exists. Add a nav entry in `Header.tsx`/`Footer.tsx`
at the same time.

## Update Imperial College status

`src/content/education.ts`: change `imperialAdmission` to `"admitted"` or `"not-admitted"`. Pending shows a
dashed "admission pending" note; not-admitted removes the entry. A unit test guards the pending wording.

## Update the CV

1. Put the new LaTeX-generated PDFs somewhere outside the repo.
2. `python scripts/redact_cv.py <source_EN.pdf> public/cv/Hamza_Cherif_CV_EN.pdf` (same for FR). The source is never modified.
3. `python scripts/check-privacy.py` must pass (one page, no phone in text or streams).
4. Update `profile.cvUpdated` in `src/content/profile.ts`.

## Strip image metadata

```bash
python -c "from PIL import Image; im=Image.open('in.jpg'); im.save('out.jpg', quality=90)"
```
(re-saving without `exif=` drops EXIF/GPS). `check-privacy.py` fails the build on any EXIF.
