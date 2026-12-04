import type { L, LList } from "@/i18n/config";
import type { Status } from "./education";

export type Metric = { value: string; label: L; note?: L };

export type Experience = {
  slug: string;
  company: string;
  place: L;
  country: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  period: L;
  role: L;
  status: Status;
  summary: L;
  /** Exact achievements from the CV, in both languages. */
  highlights: LList;
  stack: string[];
  metrics: Metric[];
  /** true when a dedicated case-study page exists under /experience/[slug] */
  caseStudy: boolean;
};

/** Source of every line below: the two CVs dated 2026-12-04. No figure here is estimated. */
export const experiences: Experience[] = [
  {
    slug: "axodyn",
    company: "AXODYN",
    place: { en: "Lyon, France", fr: "Lyon, France" },
    country: "FR",
    start: "2026-05",
    end: "2026-08",
    period: { en: "May – Aug. 2026", fr: "Mai – août 2026" },
    role: { en: "Engineering Intern, Business Process Automation", fr: "Stage ingénieur en automatisation des processus métiers" },
    status: "past",
    summary: {
      en: "Three automation tools for the HR and sales teams, built with Python, APIs and AI-assisted development.",
      fr: "Trois outils d’automatisation pour les équipes RH et commerciales, construits avec Python, des API et le développement assisté par IA.",
    },
    highlights: {
      en: [
        "Designed and delivered 3 automation tools for HR and sales teams using Python, APIs and AI-assisted development.",
        "Automated new-hire document generation via the BoondManager CRM API, reducing processing time from 15–20 minutes to a few seconds per hire.",
        "Built an automated KPI reporting pipeline (Python, REST APIs, Power Automate) covering 20 employees, 5 agencies and 17 commercial action types.",
        "Developed a Python/Streamlit prospecting app with Microsoft Graph API, OAuth2, reply detection and automated follow-ups, refined through user feedback.",
      ],
      fr: [
        "Conception et livraison de 3 outils d’automatisation pour les équipes RH et commerciales, via Python, des API et le développement assisté par IA.",
        "Automatisation de la génération des documents d’embauche via l’API CRM BoondManager, réduisant le temps de traitement de 15–20 minutes à quelques secondes par recrutement.",
        "Création d’un pipeline automatisé de reporting KPI (Python, API REST, Power Automate) couvrant 20 collaborateurs, 5 agences et 17 types d’actions commerciales.",
        "Développement d’une application de prospection Python/Streamlit avec Microsoft Graph API, OAuth2, détection des réponses et relances automatisées, améliorée selon les retours utilisateurs.",
      ],
    },
    stack: ["Python", "REST APIs", "BoondManager API", "Power Automate", "Streamlit", "Microsoft Graph API", "OAuth2"],
    metrics: [
      { value: "3", label: { en: "automation tools delivered", fr: "outils d’automatisation livrés" } },
      { value: "15–20 min → s", label: { en: "per new-hire document set", fr: "par dossier d’embauche" } },
      { value: "20 · 5 · 17", label: { en: "employees · agencies · action types in the KPI report", fr: "collaborateurs · agences · types d’actions dans le reporting" } },
    ],
    caseStudy: true,
  },
  {
    slug: "nowcode-it",
    company: "NowCode IT",
    place: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    country: "MA",
    start: "2025-06",
    end: "2025-08",
    period: { en: "Jun. – Aug. 2025", fr: "Juin – août 2025" },
    role: { en: "Junior No-Code Developer Intern", fr: "Stage en développement d’applications no-code" },
    status: "past",
    summary: {
      en: "Web applications and automated workflows for industrial and education clients, built with Bubble and external APIs.",
      fr: "Applications web et processus automatisés pour des clients industriels et éducatifs, avec Bubble et des API externes.",
    },
    highlights: {
      en: [
        "Developed web applications and automated workflows for industrial and education clients using Bubble and external APIs.",
        "Designed a pre-order system integrating bookings, administrative validation, automated emails and data modelling.",
      ],
      fr: [
        "Développement d’applications web et automatisation de processus pour des clients industriels et éducatifs via Bubble et des API externes.",
        "Conception d’un système de précommande intégrant réservations, validation administrative, e-mails automatisés et modélisation des données.",
      ],
    },
    stack: ["Bubble", "External APIs", "Data modelling"],
    metrics: [],
    caseStudy: false,
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
