import type { L } from "@/i18n/config";

/**
 * Skills exactly as listed on the CV, each linked to evidence ids from evidence.ts.
 * No levels, no percentages. A skill with no public evidence says so instead of pretending.
 */
export type Skill = { name: string; query: string; evidence: string[] };
export type SkillGroup = { id: string; label: L; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: { en: "Programming", fr: "Programmation" },
    skills: [
      { name: "Python", query: "python", evidence: ["axodyn-onboarding", "axodyn-kpi", "axodyn-prospecting", "ih-ranking", "ih-ingestion"] },
      { name: "SQL", query: "postgresql", evidence: ["ih-platform", "ih-ingestion"] },
      { name: "Java", query: "java", evidence: [] },
    ],
  },
  {
    id: "ai-data",
    label: { en: "AI & data", fr: "IA & data" },
    skills: [
      { name: "Machine learning", query: "machine learning", evidence: ["imt-coursework", "research-rbergomi", "ih-evaluation"] },
      { name: "NLP", query: "nlp", evidence: ["ih-ranking"] },
      { name: "Information retrieval", query: "information retrieval bm25 ranking", evidence: ["ih-ranking", "ih-evaluation", "imt-coursework"] },
      { name: "Probabilistic modelling", query: "probabilistic", evidence: ["imt-coursework"] },
      { name: "Monte Carlo methods", query: "monte carlo", evidence: ["imt-coursework", "research-rbergomi"] },
    ],
  },
  {
    id: "engineering",
    label: { en: "Engineering", fr: "Ingénierie" },
    skills: [
      { name: "Data pipelines", query: "data pipeline", evidence: ["axodyn-kpi", "ih-ingestion"] },
      { name: "REST APIs", query: "rest api", evidence: ["axodyn-kpi", "axodyn-onboarding", "ih-platform"] },
      { name: "PostgreSQL", query: "postgresql", evidence: ["ih-platform", "ih-ingestion"] },
      { name: "FastAPI", query: "fastapi", evidence: ["ih-platform"] },
      { name: "Streamlit", query: "streamlit", evidence: ["axodyn-prospecting"] },
      { name: "Docker", query: "docker", evidence: ["ih-platform"] },
      { name: "Git", query: "github", evidence: ["ih-platform"] },
      { name: "GitHub Actions", query: "github actions", evidence: ["ih-platform", "ih-ingestion"] },
    ],
  },
  {
    id: "automation",
    label: { en: "Automation", fr: "Automatisation" },
    skills: [
      { name: "Power Automate", query: "power automate", evidence: ["axodyn-kpi"] },
      { name: "Microsoft Graph API", query: "microsoft graph", evidence: ["axodyn-prospecting"] },
      { name: "OAuth2", query: "oauth2", evidence: ["axodyn-prospecting"] },
      { name: "JWT", query: "jwt", evidence: [] },
      { name: "Bubble", query: "bubble", evidence: ["nowcode-apps", "nowcode-preorder"] },
    ],
  },
];
