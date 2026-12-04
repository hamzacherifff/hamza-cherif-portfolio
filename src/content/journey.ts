import type { L } from "@/i18n/config";
import type { Status } from "./education";

/** City-level only. Coordinates are public city centres, never addresses. */
export type Place = {
  id: string;
  name: L;
  lat: number;
  lon: number;
  status: Status;
  when: L;
  what: L;
  /** Label placement relative to the dot. */
  anchor?: "left" | "right";
};

export const places: Place[] = [
  {
    id: "riyadh",
    name: { en: "Riyadh", fr: "Riyad" },
    lat: 24.71,
    lon: 46.68,
    status: "past",
    when: { en: "Childhood", fr: "Enfance" },
    what: {
      en: "A large part of my childhood. Competitive swimming at regional and national levels in Saudi Arabia.",
      fr: "Une grande partie de mon enfance. Natation en compétition aux niveaux régional et national en Arabie saoudite.",
    },
  },
  {
    id: "casablanca",
    name: { en: "Casablanca", fr: "Casablanca" },
    lat: 33.57,
    lon: -7.59,
    status: "past",
    when: { en: "Summer 2025", fr: "Été 2025" },
    what: { en: "Junior no-code developer intern at NowCode IT.", fr: "Stage en développement no-code chez NowCode IT." },
    anchor: "left",
  },
  {
    id: "tunisia",
    name: { en: "Tunisia", fr: "Tunisie" },
    lat: 36.4,
    lon: 10.0,
    status: "present",
    when: { en: "Since 2021", fr: "Depuis 2021" },
    what: { en: "Volunteering at Éveil de l’Enfant, supporting children with learning difficulties.", fr: "Bénévolat à l’Éveil de l’Enfant, soutien d’enfants en difficulté d’apprentissage." },
  },
  {
    id: "lyon",
    name: { en: "Lyon", fr: "Lyon" },
    lat: 45.76,
    lon: 4.84,
    status: "past",
    when: { en: "Summer 2026", fr: "Été 2026" },
    what: { en: "Engineering intern in business process automation at AXODYN.", fr: "Stage ingénieur en automatisation des processus chez AXODYN." },
    anchor: "left",
  },
  {
    id: "lille",
    name: { en: "Lille · Douai", fr: "Lille · Douai" },
    lat: 50.5,
    lon: 3.1,
    status: "present",
    when: { en: "2025 – today", fr: "2025 – aujourd’hui" },
    what: { en: "Engineering studies in Data Science & AI at IMT Nord Europe.", fr: "Études d’ingénieur en Data Science et IA à IMT Nord Europe." },
  },
  {
    id: "irvine",
    name: { en: "Irvine", fr: "Irvine" },
    lat: 33.68,
    lon: -117.83,
    status: "upcoming",
    when: { en: "Jan. – Mar. 2027", fr: "Janv. – mars 2027" },
    what: { en: "Upcoming exchange at UC Irvine: Data Analytics for Business.", fr: "Échange à venir à UC Irvine : Data Analytics for Business." },
  },
  {
    id: "london",
    name: { en: "London", fr: "Londres" },
    lat: 51.5,
    lon: -0.13,
    status: "conditional",
    when: { en: "2027 – 2028, if admitted", fr: "2027 – 2028, si admis" },
    what: {
      en: "Imperial College London, MSc AI Applications and Innovation. Nominated for the double degree; admission pending.",
      fr: "Imperial College London, MSc AI Applications and Innovation. Présélectionné pour le double diplôme ; admission en attente.",
    },
    anchor: "left",
  },
];

/** Order in which the path is drawn. */
export const route = ["riyadh", "lille", "casablanca", "lyon", "irvine", "london"];
