import { describe, expect, it } from "vitest";
import { switchLocalePath } from "@/i18n/config";
import en from "@/i18n/en";
import fr from "@/i18n/fr";

describe("switchLocalePath", () => {
  it.each([
    ["/en", "fr", "/fr"],
    ["/en/work/internship-hunter-ai", "fr", "/fr/work/internship-hunter-ai"],
    ["/fr/about", "en", "/en/about"],
    ["/", "fr", "/fr"],
    ["/about", "en", "/en/about"],
  ] as const)("%s → %s", (from, to, expected) => {
    expect(switchLocalePath(from, to)).toBe(expected);
  });
});

/** Every key path present in one dictionary must exist in the other. */
function keys(o: unknown, prefix = ""): string[] {
  if (o === null || typeof o !== "object") return [prefix];
  return Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("dictionaries", () => {
  it("French covers every English key", () => {
    expect(keys(fr).sort()).toEqual(keys(en).sort());
  });
  it("has no empty strings", () => {
    const walk = (o: unknown): string[] => (typeof o === "string" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(walk) : []);
    expect(walk(en).filter((s) => !s.trim())).toEqual([]);
    expect(walk(fr).filter((s) => !s.trim())).toEqual([]);
  });
});
