import type { L } from "@/i18n/config";

/**
 * Identity, contact and availability. Source: Hamza_CV_EN.pdf / Hamza_CV_FR.pdf (2026-12-04).
 * The phone number on the original CV is deliberately NOT published.
 */
export const profile = {
  name: "Hamza Cherif",
  givenName: "Hamza",
  familyName: "Cherif",
  email: "hamzacherif2005@gmail.com",
  github: "https://github.com/hamzacherifff",
  githubHandle: "hamzacherifff",
  linkedin: "https://www.linkedin.com/in/hamza--cherif/",
  location: { en: "Lille, France", fr: "Lille, France" } satisfies L,
  timeZone: "Europe/Paris",
  role: {
    en: "Data Science & AI Engineering Student",
    fr: "Élève-ingénieur en Data Science et IA",
  } satisfies L,
  school: "IMT Nord Europe",
  cv: {
    en: "/cv/Hamza_Cherif_CV_EN.pdf",
    fr: "/cv/Hamza_Cherif_CV_FR.pdf",
  } satisfies L,
  cvUpdated: "2026-12-04",
};

/**
 * Availability shown in the hero, the contact section and the command palette.
 * To update: change `open`, and the two strings. See LEARNING_GUIDE.md.
 */
export const availability = {
  open: true,
  short: {
    en: "Open to a 4–6 month internship from April 2027",
    fr: "Disponible pour un stage de 4 à 6 mois dès avril 2027",
  } satisfies L,
};

export const languages: { name: L; level: L; cefr: number | "native"; note?: L }[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" }, cefr: "native" },
  { name: { en: "French", fr: "Français" }, level: { en: "Native", fr: "Langue maternelle" }, cefr: "native" },
  {
    name: { en: "English", fr: "Anglais" },
    level: { en: "Bilingual", fr: "Bilingue" },
    cefr: "native",
    note: { en: "TOEIC 960/990", fr: "TOEIC 960/990" },
  },
  { name: { en: "Spanish", fr: "Espagnol" }, level: { en: "B2", fr: "B2" }, cefr: 4 },
  { name: { en: "Italian", fr: "Italien" }, level: { en: "B1", fr: "B1" }, cefr: 3 },
];
