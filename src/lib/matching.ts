/**
 * A transparent, simplified re-implementation of Internship Hunter AI's scoring rule
 * (docs/ARCHITECTURE.md, "Matching engine"), for the educational demo on the case study.
 *
 *   score = 100 × Σ wᵢ · componentᵢ / Σ wᵢ   over the components that are known
 *   weights: relevance 0.35 · skills 0.30 · domain 0.15 · eligibility 0.20
 *   if a hard eligibility check fails: score = min(score, 40)
 *
 * Simplifications versus production (all disclosed in the UI):
 * - relevance uses BM25 only, min-max normalised over the demo set (production averages
 *   min-max BM25 and TF-IDF cosine, and can fuse embeddings with RRF);
 * - skills are exact matches on a tiny fixed list (production uses a taxonomy with aliases
 *   and a “learning” half-credit);
 * - eligibility checks one constraint (start date); production checks dates, duration,
 *   languages, work authorisation, final year and degree level, quoting the posting.
 */
import { buildIndex, search } from "./bm25";

export const WEIGHTS = { relevance: 0.35, skills: 0.3, domain: 0.15, eligibility: 0.2 } as const;
export const HARD_CAP = 40;

export type Posting = {
  id: string;
  title: string;
  company: string;
  text: string;
  skills: string[];
  domain: "ml" | "data" | "software" | "quant" | "product";
  /** Earliest start month the posting accepts, or null when the posting says nothing. */
  start: string | null;
  startEvidence?: string;
};

export type Persona = {
  id: string;
  label: { en: string; fr: string };
  query: string;
  skills: string[];
  domains: Posting["domain"][];
  availableFrom: string; // YYYY-MM
};

export type Component = { key: keyof typeof WEIGHTS; value: number | null };

export type MatchResult = {
  posting: Posting;
  score: number;
  capped: boolean;
  components: Component[];
  matchedSkills: string[];
  missingSkills: string[];
  eligibility: "ok" | "issue" | "unknown";
};

export type Mode = "bm25" | "engine";

export function rank(persona: Persona, postings: Posting[], mode: Mode): MatchResult[] {
  const index = buildIndex(postings.map((p) => ({ id: p.id, text: `${p.text}` })));
  const bm = search(index, persona.query);
  const raw = new Map(bm.map((r) => [r.id, r.score]));
  const values = [...raw.values()];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const norm = (v: number) => (max > min ? (v - min) / (max - min) : 0);

  const results = postings.map((p): MatchResult => {
    const relevance = norm(raw.get(p.id) ?? 0);
    const matched = p.skills.filter((s) => persona.skills.includes(s));
    const missing = p.skills.filter((s) => !persona.skills.includes(s));
    const skills = p.skills.length ? Math.min(1, matched.length / 3) : null;
    const domain = persona.domains.includes(p.domain) ? 1 : 0;
    const eligibility: MatchResult["eligibility"] = p.start === null ? "unknown" : p.start < persona.availableFrom ? "issue" : "ok";
    // A posting that must start before the candidate is available is a hard issue.
    const elig = eligibility === "unknown" ? null : eligibility === "ok" ? 1 : 0;

    const components: Component[] = [
      { key: "relevance", value: relevance },
      { key: "skills", value: skills },
      { key: "domain", value: domain },
      { key: "eligibility", value: elig },
    ];

    if (mode === "bm25") {
      return { posting: p, score: Math.round(relevance * 100), capped: false, components: [components[0]!], matchedSkills: matched, missingSkills: missing, eligibility };
    }

    let num = 0;
    let den = 0;
    for (const c of components) {
      if (c.value === null) continue;
      num += WEIGHTS[c.key] * c.value;
      den += WEIGHTS[c.key];
    }
    let score = den ? (100 * num) / den : 0;
    const capped = eligibility === "issue" && score > HARD_CAP;
    if (eligibility === "issue") score = Math.min(score, HARD_CAP);
    return { posting: p, score: Math.round(score), capped, components, matchedSkills: matched, missingSkills: missing, eligibility };
  });

  return results.sort((a, b) => b.score - a.score || a.posting.id.localeCompare(b.posting.id));
}
