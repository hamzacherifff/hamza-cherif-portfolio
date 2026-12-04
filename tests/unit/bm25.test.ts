import { describe, expect, it } from "vitest";
import { B, K1, buildIndex, idf, normalize, search, tokenize, unknownTerms } from "@/lib/bm25";

const docs = [
  { id: "a", text: "machine learning ranking engine with BM25" },
  { id: "b", text: "volunteering with children in Tunisia" },
  { id: "c", text: "machine learning machine learning research on rough volatility" },
];

describe("bm25", () => {
  it("uses the same parameters as Internship Hunter AI", () => {
    expect(K1).toBe(1.5);
    expect(B).toBe(0.75);
  });

  it("normalizes accents and case", () => {
    expect(normalize("Éveil de l'Enfant")).toContain("eveil");
  });

  it("drops stopwords in English and French", () => {
    const t = tokenize("the ranking of les modèles");
    expect(t).not.toContain("the");
    expect(t).not.toContain("les");
  });

  it("idf is positive and larger for rarer terms", () => {
    const index = buildIndex(docs);
    expect(idf(index, "volatility")).toBeGreaterThan(idf(index, "machine"));
    expect(idf(index, "machine")).toBeGreaterThan(0);
  });

  it("ranks matching documents and explains contributions", () => {
    const index = buildIndex(docs);
    const res = search(index, "ranking engine");
    expect(res[0]?.id).toBe("a");
    const total = res[0]!.terms.reduce((s, t) => s + t.contribution, 0);
    expect(total).toBeCloseTo(res[0]!.score, 6);
    expect(res.find((r) => r.id === "b")?.score).toBe(0);
  });

  it("scores everything zero for an empty query", () => {
    expect(search(buildIndex(docs), "").every((r) => r.score === 0)).toBe(true);
  });

  it("reports query terms the index has never seen", () => {
    expect(unknownTerms(buildIndex(docs), "kubernetes ranking")).toEqual(tokenize("kubernetes"));
  });
});
