import type { L, LList } from "@/i18n/config";

/** Source: CVs dated 2026-12-04. Ongoing: no result, model or publication exists yet. */
export const research = {
  slug: "rough-volatility",
  title: { en: "Deep Learning for Rough Volatility Models", fr: "Deep learning appliqué aux modèles de volatilité rugueuse" } satisfies L,
  period: { en: "2026 – present", fr: "2026 – en cours" } satisfies L,
  status: "ongoing" as const,
  context: { en: "Group research project, IMT Nord Europe", fr: "Projet de recherche en groupe, IMT Nord Europe" } satisfies L,
  role: {
    en: "I contribute to the deep learning component of the project.",
    fr: "Je contribue au volet deep learning du projet.",
  } satisfies L,
  objective: {
    en: "Develop a neural-network surrogate of the rough Bergomi model and benchmark its accuracy and computational efficiency.",
    fr: "Développer un modèle de substitution neuronal du modèle rough Bergomi et évaluer sa précision et son efficacité computationnelle.",
  } satisfies L,
  why: {
    en: "Rough volatility models describe how volatility behaves in markets well, but pricing under them relies on Monte Carlo simulation, which is slow. A trained network that approximates the pricing map could answer in a fraction of the time, if it stays accurate. Measuring that “if” is the point of the project.",
    fr: "Les modèles de volatilité rugueuse décrivent bien le comportement de la volatilité, mais la valorisation sous ces modèles repose sur la simulation Monte Carlo, qui est lente. Un réseau entraîné à approcher la fonction de prix pourrait répondre bien plus vite, à condition de rester précis. Mesurer cette condition est l’objet du projet.",
  } satisfies L,
  topics: {
    en: ["Rough volatility", "Monte Carlo methods", "Deep learning", "Time-series modelling", "Option pricing", "Statistical evaluation"],
    fr: ["Volatilité rugueuse", "Méthodes de Monte Carlo", "Deep learning", "Modélisation de séries temporelles", "Valorisation d’options", "Évaluation statistique"],
  } satisfies LList,
};
