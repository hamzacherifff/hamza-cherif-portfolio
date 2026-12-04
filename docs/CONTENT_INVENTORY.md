# Content inventory

Every public claim, its source, and its verification status. Last verified **2026-12-04**.
Legend: ✅ verified against a source · 🟡 written from the brief, owner should confirm wording · ⛔ deliberately excluded.

## Sources

| Id | Source |
| --- | --- |
| CV-EN / CV-FR | `Hamza_CV__EN_.pdf`, `Hamza_CV_FR.pdf` (Downloads, LaTeX, one page) |
| IH | Public repo `hamzacherifff/internship-hunter-ai` (README, docs/ARCHITECTURE.md, docs/benchmarks/PUBLIC_RESULTS_EMBEDDINGS.md, tests), live site |
| BRIEF | The project brief written by the owner |

## Identity and status

| Claim | Source | Status |
| --- | --- | --- |
| Engineering student, Data Science & AI, IMT Nord Europe, 2025–2028, CGPA 3.43/4.0, listed coursework | CV | ✅ |
| Seeking a 4–6 month internship from April 2027 | CV | ✅ |
| UC Irvine, ACP Data Analytics for Business, Jan–Mar 2027 (upcoming) | CV | ✅ |
| Imperial College London MSc AI Applications and Innovation, Sept. 2027–2028: **selected for double-degree nomination, admission pending**; shown dashed/"conditional", excluded from JSON-LD/SEO | CV + BRIEF | ✅ |
| McKinsey Forward 2026: coursework completed, **certificate pending** | CV | ✅ |
| Languages and levels (CEFR mapping from CV levels) | CV | ✅ |
| Public e-mail `contact@hamzacherif.com` (Zoho Mail on the owner's domain, set up and tested 2026-12-04; see `EMAIL_SETUP.md`) | Owner | ✅ |
| Phone number | CV | ⛔ never published |

## Experience

| Claim | Source | Status |
| --- | --- | --- |
| AXODYN, Engineering Intern, Business Process Automation, Lyon, May–Aug 2026 | CV | ✅ |
| New-hire documents via BoondManager CRM API, 15–20 min → a few seconds per hire | CV | ✅ |
| KPI pipeline (Python, REST APIs, Power Automate): 20 employees, 5 agencies, 17 action types | CV | ✅ |
| Prospecting app (Python/Streamlit, Microsoft Graph API, OAuth2, reply detection, follow-ups, user feedback) | CV | ✅ |
| "3 automation tools delivered" | CV (three bullets) | ✅ |
| AXODYN case-study "before" framing (manual preparation from the CRM) | inferred from CV bullet | 🟡 confirm |
| No employee names, client data or internal screenshots; workflow diagrams are illustrations | BRIEF | ✅ |
| NowCode IT, Junior No-Code Developer Intern, Casablanca, Jun–Aug 2025, pre-order system | CV | ✅ |

## Internship Hunter AI

| Claim | Source | Status |
| --- | --- | --- |
| 447 internships stored at the first scheduled ingestion into production, 2026-12-04 | IH | ✅ (dated; live count changes) |
| Registry: 122 boards, 121 companies, 10 countries; 5 ATS vendors | IH | ✅ |
| Ingestion every 6 h (cron `17 */6 * * *`) | IH | ✅ |
| Benchmark: 6,445 postings (test split), corpus fetched 2026-12-03, 5 synthetic personas, machine proxy labels | IH | ✅ |
| Macro table (BM25 NDCG@10 0.816 / AUC 0.830; full engine 0.865 / 0.793; embeddings max 0.631 / 0.785; RRF 0.823–0.825 / 0.841 …) and caveats (no significant per-persona gain; two CI lower bounds at +0.00) | IH | ✅ |
| 92 tests passing on PostgreSQL 16 + pgvector; 14/14 production smoke steps, 2026-12-04 | IH | ✅ |
| Topology Vercel → Render (Frankfurt) → Neon (Frankfurt); Apache-2.0 | IH | ✅ |
| Built with AI-assisted development directed and reviewed by Hamza | BRIEF | ✅ disclosed on home, case study and search results |
| "Started from a problem I had myself" | BRIEF | 🟡 confirm wording |
| Screenshots: live landing captured 2026-12-04; three demo-account screenshots from the public repo | IH | ✅ |

## Research

| Claim | Source | Status |
| --- | --- | --- |
| Deep Learning for Rough Volatility Models, group project, IMT Nord Europe, 2026–present, ongoing; neural surrogate of rough Bergomi, benchmark accuracy/efficiency; contributes to the deep learning component | CV | ✅ |
| "Why it matters" paragraph | written for the site | 🟡 confirm |
| Diagram labelled "Research overview, not results"; no results claimed | — | ✅ |
| Plain-language line "can a neural network replace a Monte Carlo simulation for pricing options, keeping the accuracy while answering much faster?" — a question restating the `why` above, not a result | CV / research page | ✅ |

## Personal

| Claim | Source | Status |
| --- | --- | --- |
| Volunteering, Éveil de l'Enfant, Tunisia, since 2021 | CV | ✅ |
| Competitive swimming, regional and national level, Saudi Arabia (Riyadh childhood) | CV + BRIEF | 🟡 confirm phrasing |
| Interests: football, fitness, entrepreneurship, business strategy, finance as secondary | BRIEF | 🟡 confirm |

## Excluded on purpose

⛔ PatternPulse, Meat Grill, Kalisept · ⛔ future projects (e.g. Atlas AI) · ⛔ phone, address, date of birth,
passport/visa, transcripts · ⛔ private Internship Hunter repository content · ⛔ invented metrics, users or ROI.

## CV ↔ site consistency (checked 2026-12-04)

Both PDFs in `public/cv/` were compared line by line with `src/content/*` and `src/i18n/*`. Figures (3 tools,
15–20 min, 20 · 5 · 17, 447, 122, 6,445, 92, 14, CGPA 3.43, TOEIC 960), dates and roles match exactly.
Wording-only nuances, left as they are:

- FR CV, volunteering: "soutien scolaire"; site FR: "soutien d’enfants en difficulté d’apprentissage" (matches the EN CV).
- FR CV, Internship Hunter AI: "122 sources"; site: "122 job boards" (same figure).
- The site gives more detail than the CV (TF-IDF and Reciprocal Rank Fusion in the benchmark, 121 companies in
  10 countries, 6 h ingestion cadence, childhood in Riyadh); none contradicts it.
