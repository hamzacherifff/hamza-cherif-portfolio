import type { L, LList } from "@/i18n/config";

/**
 * Status vocabulary shared by education, experience and the timeline.
 * past: finished · present: ongoing · upcoming: confirmed, not started · conditional: depends on a decision
 */
export type Status = "past" | "present" | "upcoming" | "conditional";

export type Education = {
  id: string;
  school: string;
  place: L;
  country: string;
  period: L;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  degree: L;
  status: Status;
  note?: L;
  details?: LList;
};

/**
 * Imperial College London: ADMISSION PENDING.
 * When the decision arrives, edit `imperialAdmission` below (see LEARNING_GUIDE.md).
 * Never describe it as an admission, enrolment or degree while it is "pending".
 */
export type ImperialAdmission = "pending" | "admitted" | "not-admitted";
export const imperialAdmission = "pending" as ImperialAdmission;

const imperialNote: Record<ImperialAdmission, L> = {
  pending: {
    en: "Selected by IMT Nord Europe for double-degree nomination. Admission pending.",
    fr: "Présélectionné par IMT Nord Europe pour le double diplôme. Admission en attente.",
  },
  admitted: {
    en: "Double-degree programme with IMT Nord Europe. Admitted.",
    fr: "Double diplôme avec IMT Nord Europe. Admis.",
  },
  "not-admitted": { en: "", fr: "" },
};

const all: Education[] = [
  {
    id: "imt",
    school: "IMT Nord Europe",
    place: { en: "Douai, France", fr: "Douai, France" },
    country: "FR",
    period: { en: "2025 – 2028", fr: "2025 – 2028" },
    start: "2025-09",
    end: "2028-06",
    degree: { en: "Engineering degree, Data Science & AI", fr: "Diplôme d’ingénieur, Data Science et IA" },
    status: "present",
    note: { en: "CGPA 3.43 / 4.0", fr: "GPA 3,43 / 4,0" },
    details: {
      en: ["Machine learning", "Probabilistic modelling", "Monte Carlo methods", "Optimisation", "Data mining", "Similarity search"],
      fr: ["Machine learning", "Modélisation probabiliste", "Méthodes de Monte Carlo", "Optimisation", "Fouille de données", "Recherche de similarités"],
    },
  },
  {
    id: "uci",
    school: "University of California, Irvine",
    place: { en: "Irvine, United States", fr: "Irvine, États-Unis" },
    country: "US",
    period: { en: "Jan. – Mar. 2027", fr: "Janv. – mars 2027" },
    start: "2027-01",
    end: "2027-03",
    degree: { en: "Academic exchange, ACP Data Analytics for Business", fr: "Échange académique, ACP Data Analytics for Business" },
    status: "upcoming",
    note: { en: "Upcoming", fr: "À venir" },
  },
];

if (imperialAdmission !== "not-admitted") {
  all.push({
    id: "imperial",
    school: "Imperial College London",
    place: { en: "London, United Kingdom", fr: "Londres, Royaume-Uni" },
    country: "GB",
    period: { en: "Sept. 2027 – Sept. 2028 (expected)", fr: "Sept. 2027 – sept. 2028 (prévisionnel)" },
    start: "2027-09",
    end: "2028-09",
    degree: { en: "MSc Artificial Intelligence Applications and Innovation", fr: "MSc Artificial Intelligence Applications and Innovation" },
    status: imperialAdmission === "pending" ? "conditional" : "upcoming",
    note: imperialNote[imperialAdmission],
  });
}

export const education = all;
