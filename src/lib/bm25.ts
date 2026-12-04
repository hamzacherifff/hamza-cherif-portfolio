/**
 * Okapi BM25, the same formula and parameters as the lexical stage of Internship Hunter AI
 * (docs/ARCHITECTURE.md): k1 = 1.5, b = 0.75, idf = ln(1 + (N − df + 0.5) / (df + 0.5)).
 * Small and dependency-free so it runs in the browser on every keystroke.
 */

export const K1 = 1.5;
export const B = 0.75;

const STOP = new Set(
  (
    "a an and are as at be by for from has have i in is it its of on or that the this to was were will with my me we our you your " +
    "au aux avec ce ces dans de des du elle en est et il je la le les leur ma mes mon ne nous on ou par pas pour qu que qui sa se ses son sur ta te tu un une vos votre d l s c j n qu"
  ).split(" "),
);

/** Spelling variants mapped to one indexed form (applied to documents and queries alike). */
const CANON: Record<string, string> = {
  ia: "ai",
  ml: "machine",
  donnees: "data",
  donnee: "data",
  automatisation: "automation",
  automatise: "automation",
  automatisee: "automation",
  automated: "automation",
  automating: "automation",
  automate: "automation",
  recherche: "research",
  classement: "ranking",
  evaluation: "evaluation",
  evaluer: "evaluation",
  evalue: "evaluation",
  benchmarked: "benchmark",
  deploiement: "deployment",
  deployed: "deployment",
  deploye: "deployment",
  metier: "business",
  metiers: "business",
  conseil: "consulting",
  statistique: "statistic",
  statistics: "statistic",
  statistiques: "statistic",
  probabiliste: "probabilistic",
  apprentissage: "learning",
  utilisateur: "user",
  utilisateurs: "user",
  users: "user",
  processus: "process",
  pipelines: "pipeline",
  recommandation: "recommendation",
  recommandations: "recommendation",
};

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function tokenize(text: string): string[] {
  const out: string[] = [];
  for (const raw of normalize(text).split(/[^a-z0-9+#.]+/)) {
    let tok = raw.replace(/^[.]+|[.]+$/g, "");
    if (!tok || STOP.has(tok)) continue;
    if (tok.length > 4 && tok.endsWith("s") && !tok.endsWith("ss")) tok = tok.slice(0, -1);
    tok = CANON[tok] ?? tok;
    out.push(tok);
  }
  return out;
}

export type Doc = { id: string; text: string };

export type Index = {
  ids: string[];
  tf: Map<string, number>[];
  len: number[];
  avgdl: number;
  df: Map<string, number>;
  N: number;
};

export function buildIndex(docs: Doc[]): Index {
  const tf: Map<string, number>[] = [];
  const len: number[] = [];
  const df = new Map<string, number>();
  for (const d of docs) {
    const toks = tokenize(d.text);
    const m = new Map<string, number>();
    for (const t of toks) m.set(t, (m.get(t) ?? 0) + 1);
    for (const t of m.keys()) df.set(t, (df.get(t) ?? 0) + 1);
    tf.push(m);
    len.push(toks.length);
  }
  const N = docs.length;
  const avgdl = len.reduce((a, b) => a + b, 0) / Math.max(N, 1);
  return { ids: docs.map((d) => d.id), tf, len, avgdl, df, N };
}

export function idf(index: Index, term: string): number {
  const df = index.df.get(term) ?? 0;
  return Math.log(1 + (index.N - df + 0.5) / (df + 0.5));
}

export type Scored = { id: string; score: number; terms: { term: string; contribution: number }[] };

/** Score every document; terms that appear in no document are ignored. Sorted best first, ties by input order. */
export function search(index: Index, query: string): Scored[] {
  const qTerms = [...new Set(tokenize(query))];
  const results: Scored[] = index.ids.map((id, i) => {
    const tfMap = index.tf[i]!;
    const dl = index.len[i]!;
    const terms: Scored["terms"] = [];
    let score = 0;
    for (const q of qTerms) {
      const f = tfMap.get(q) ?? 0;
      if (!f) continue;
      const c = (idf(index, q) * (f * (K1 + 1))) / (f + K1 * (1 - B + (B * dl) / index.avgdl));
      score += c;
      terms.push({ term: q, contribution: c });
    }
    terms.sort((a, b) => b.contribution - a.contribution);
    return { id, score, terms };
  });
  return results
    .map((r, i) => ({ r, i }))
    .sort((a, b) => b.r.score - a.r.score || a.i - b.i)
    .map(({ r }) => r);
}

/** Query terms that matched nothing in the corpus (shown to the visitor, not hidden). */
export function unknownTerms(index: Index, query: string): string[] {
  return [...new Set(tokenize(query))].filter((t) => !index.df.has(t));
}
