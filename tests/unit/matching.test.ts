import { describe, expect, it } from "vitest";
import { HARD_CAP, WEIGHTS, rank } from "@/lib/matching";
import { demoPersonas, demoPostings } from "@/content/demo-postings";

describe("ranking demo scoring rule", () => {
  it("weights sum to 1", () => {
    expect(Object.values(WEIGHTS).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
  });

  for (const persona of demoPersonas) {
    const results = rank(persona, demoPostings, "engine");

    it(`${persona.id}: caps postings with a hard eligibility issue at ${HARD_CAP}`, () => {
      for (const r of results.filter((x) => x.eligibility === "issue")) expect(r.score).toBeLessThanOrEqual(HARD_CAP);
    });

    it(`${persona.id}: leaves unknown components out of the average instead of counting zero`, () => {
      for (const r of results.filter((x) => x.eligibility === "unknown")) {
        const elig = r.components.find((c) => c.key === "eligibility");
        expect(elig?.value).toBeNull();
        const known = r.components.filter((c) => c.value !== null);
        const den = known.reduce((s, c) => s + WEIGHTS[c.key], 0);
        const num = known.reduce((s, c) => s + WEIGHTS[c.key] * (c.value as number), 0);
        expect(r.score).toBe(Math.round((100 * num) / den));
      }
    });

    it(`${persona.id}: scores are sorted and within 0-100`, () => {
      for (let i = 1; i < results.length; i++) expect(results[i - 1]!.score).toBeGreaterThanOrEqual(results[i]!.score);
      for (const r of results) {
        expect(r.score).toBeGreaterThanOrEqual(0);
        expect(r.score).toBeLessThanOrEqual(100);
      }
    });
  }

  it("bm25 mode uses relevance only", () => {
    const r = rank(demoPersonas[0]!, demoPostings, "bm25");
    expect(r.every((x) => x.components.length === 1 && x.components[0]!.key === "relevance")).toBe(true);
  });
});
