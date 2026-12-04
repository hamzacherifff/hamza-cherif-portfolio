import { describe, expect, it } from "vitest";
import { education, imperialAdmission } from "@/content/education";
import { evidence } from "@/content/evidence";
import { skillGroups } from "@/content/skills";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import en from "@/i18n/en";
import fr from "@/i18n/fr";

const all = JSON.stringify({ education, evidence, skillGroups, projects, profile, en, fr });

describe("content invariants", () => {
  it("never publishes the phone number", () => {
    expect(all).not.toMatch(/\+33|7\s?45\s?13|0745/);
  });

  it("keeps Imperial College visibly conditional while admission is pending", () => {
    const imperial = education.find((e) => e.id === "imperial");
    if (imperialAdmission === "pending") {
      expect(imperial?.status).toBe("conditional");
      expect(imperial?.note?.en).toMatch(/pending/i);
      expect(imperial?.note?.fr).toMatch(/attente/i);
    }
    expect(all).not.toMatch(/admitted to Imperial|Imperial College graduate|diplômé d'Imperial/i);
  });

  it("does not call McKinsey Forward an awarded certificate", () => {
    expect(en.aboutPage.mckinseyStatus).toMatch(/pending/i);
    expect(all).not.toMatch(/McKinsey[^"]{0,40}certified/i);
  });

  it("excludes projects the owner asked to leave out", () => {
    expect(all).not.toMatch(/PatternPulse|Meat Grill|Kalisept|Atlas AI/i);
  });

  it("every skill evidence id exists", () => {
    const ids = new Set(evidence.map((e) => e.id));
    for (const g of skillGroups) for (const s of g.skills) for (const id of s.evidence) expect(ids.has(id), `${s.name}: ${id}`).toBe(true);
  });

  it("every project image has alt text in both languages", () => {
    for (const p of projects) for (const img of p.images) expect(img.alt.en && img.alt.fr).toBeTruthy();
  });

  it("evidence documents are unique", () => {
    expect(new Set(evidence.map((e) => e.id)).size).toBe(evidence.length);
  });
});
