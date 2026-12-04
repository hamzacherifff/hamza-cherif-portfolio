import type { L, LList } from "@/i18n/config";

export type ProjectStatus = "live" | "in-progress" | "archived";

export type ProjectMetric = {
  value: string;
  label: L;
  /** When and how the number was measured: always shown next to it. */
  context: L;
};

export type ProjectImage = { src: string; width: number; height: number; alt: L; caption?: L };

export type BenchmarkRow = {
  method: string;
  label: L;
  family: "lexical" | "semantic" | "hybrid" | "engine" | "baseline";
  p10: number;
  r20: number;
  ndcg10: number;
  mrr: number;
  auc: number;
};

export type Project = {
  id: string;
  slug: string;
  title: L;
  tagline: L;
  summary: L;
  category: L;
  status: ProjectStatus;
  start: string;
  completed?: string;
  featured: boolean;
  repo?: string;
  live?: string;
  docs?: { label: L; href: string }[];
  stack: string[];
  images: ProjectImage[];
  metrics: ProjectMetric[];
  methods: LList;
  limitations: LList;
  contributions: L;
  aiDisclosure: L;
  dataProvenance: L;
  benchmark?: { date: string; corpus: L; rows: BenchmarkRow[]; source: string };
  related: string[];
  /** Identifiers of custom interactive components rendered on the case-study page. */
  interactive: ("architecture" | "ranking-demo" | "benchmark")[];
};

const IH_REPO = "https://github.com/hamzacherifff/internship-hunter-ai";

/**
 * Internship Hunter AI. Every metric verified on 2026-12-04 against the public repository
 * (README.md, PROJECT_STATUS.md, docs/benchmarks/PUBLIC_RESULTS_EMBEDDINGS.md,
 * .github/workflows/ingest.yml). See CONTENT_INVENTORY.md.
 */
export const projects: Project[] = [
  {
    id: "internship-hunter-ai",
    slug: "internship-hunter-ai",
    title: { en: "Internship Hunter AI", fr: "Internship Hunter AI" },
    tagline: {
      en: "An internship recommender that shows its work.",
      fr: "Un moteur de recommandation de stages qui montre son raisonnement.",
    },
    summary: {
      en: "Open-source platform that collects internships from companies’ official job-board APIs, ranks them against each user’s profile with an explainable engine, and tracks applications. Every score comes with its breakdown and, when a posting conflicts with your constraints, the exact sentence that says so.",
      fr: "Plateforme open source qui collecte les offres de stage via les API officielles des job boards, les classe selon le profil de chaque utilisateur avec un moteur explicable, et suit les candidatures. Chaque score est détaillé et, quand une offre contredit vos contraintes, la phrase exacte qui le dit est citée.",
    },
    category: { en: "Information retrieval · Full-stack", fr: "Recherche d’information · Full-stack" },
    status: "live",
    start: "2026-12",
    completed: "2026-12",
    featured: true,
    repo: IH_REPO,
    live: "https://internship-hunter-ai-one.vercel.app",
    docs: [
      { label: { en: "Architecture", fr: "Architecture" }, href: `${IH_REPO}/blob/main/docs/ARCHITECTURE.md` },
      { label: { en: "Evaluation", fr: "Évaluation" }, href: `${IH_REPO}/blob/main/docs/EVALUATION.md` },
      { label: { en: "Public benchmark", fr: "Benchmark public" }, href: `${IH_REPO}/blob/main/docs/benchmarks/PUBLIC_RESULTS_EMBEDDINGS.md` },
      { label: { en: "Project status", fr: "État du projet" }, href: `${IH_REPO}/blob/main/PROJECT_STATUS.md` },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "httpx", "ONNX Runtime", "Next.js", "TypeScript", "Tailwind CSS", "Docker", "GitHub Actions", "Vercel", "Render", "Neon"],
    images: [
      {
        src: "/images/work/ih-landing.png",
        width: 2880,
        height: 1800,
        alt: {
          en: "Internship Hunter AI landing page in production, describing explainable internship recommendations.",
          fr: "Page d’accueil d’Internship Hunter AI en production, présentant les recommandations de stages explicables.",
        },
        caption: { en: "Production landing page, captured 2026-12-04.", fr: "Page d’accueil en production, capturée le 04/12/2026." },
      },
      {
        src: "/images/work/recommendations.jpg",
        width: 800,
        height: 512,
        alt: {
          en: "Recommendations page with the score explanation of one internship open: component bars, matched and missing skills.",
          fr: "Page des recommandations avec l’explication du score d’une offre ouverte : barres par composante, compétences présentes et manquantes.",
        },
        caption: { en: "Recommendations with the score explanation open (demo account).", fr: "Recommandations avec l’explication du score (compte de démonstration)." },
      },
      {
        src: "/images/work/profile.jpg",
        width: 800,
        height: 512,
        alt: { en: "Profile page where a user sets skills, dates, languages and preferences.", fr: "Page de profil où l’utilisateur renseigne compétences, dates, langues et préférences." },
        caption: { en: "Profile and constraints (demo account).", fr: "Profil et contraintes (compte de démonstration)." },
      },
      {
        src: "/images/work/sources.jpg",
        width: 800,
        height: 513,
        alt: { en: "Source health page listing job boards with their last run, status and number of postings.", fr: "Page de santé des sources listant les job boards avec dernier passage, statut et nombre d’offres." },
        caption: { en: "Per-source ingestion health.", fr: "Santé de la collecte, source par source." },
      },
    ],
    metrics: [
      {
        value: "447",
        label: { en: "internships stored at launch", fr: "offres de stage au lancement" },
        context: { en: "First scheduled ingestion into the production database, 2026-12-04. The live count changes with every run.", fr: "Première collecte planifiée en base de production, 04/12/2026. Le nombre évolue à chaque passage." },
      },
      {
        value: "122",
        label: { en: "job boards in the registry", fr: "job boards dans le registre" },
        context: { en: "121 companies, 10 countries; each board confirmed against the vendor’s API.", fr: "121 entreprises, 10 pays ; chaque board vérifié auprès de l’API du fournisseur." },
      },
      {
        value: "6 h",
        label: { en: "between scheduled ingestions", fr: "entre deux collectes planifiées" },
        context: { en: "GitHub Actions cron, asynchronous fetching with per-host limits.", fr: "Cron GitHub Actions, collecte asynchrone avec limites par hôte." },
      },
      {
        value: "6,445",
        label: { en: "postings in the public benchmark", fr: "offres dans le benchmark public" },
        context: { en: "Test split, corpus fetched 2026-12-03. Five synthetic personas, machine-generated labels.", fr: "Split de test, corpus collecté le 03/12/2026. Cinq personas synthétiques, labels générés automatiquement." },
      },
      {
        value: "92",
        label: { en: "tests passing on PostgreSQL", fr: "tests réussis sur PostgreSQL" },
        context: { en: "PostgreSQL 16 + pgvector, 2026-12-04.", fr: "PostgreSQL 16 + pgvector, 04/12/2026." },
      },
      {
        value: "14/14",
        label: { en: "production smoke-test steps", fr: "étapes du test de bout en bout en production" },
        context: { en: "Sign-up to account deletion, against the live site, 2026-12-04.", fr: "De l’inscription à la suppression du compte, sur le site en ligne, 04/12/2026." },
      },
    ],
    methods: {
      en: ["BM25 (k1 = 1.5, b = 0.75)", "TF-IDF cosine", "Skill taxonomy with aliases", "Rule-based eligibility checks with quoted evidence", "Rocchio-style feedback", "Optional sentence embeddings fused by Reciprocal Rank Fusion"],
      fr: ["BM25 (k1 = 1,5, b = 0,75)", "Cosinus TF-IDF", "Taxonomie de compétences avec alias", "Contrôles d’éligibilité par règles, avec citation", "Feedback de type Rocchio", "Embeddings optionnels fusionnés par Reciprocal Rank Fusion"],
    },
    limitations: {
      en: [
        "Evaluation uses machine labels only. A human-labelled evaluation has not started: it needs annotations by people.",
        "On the public benchmark, no method beat BM25 significantly on NDCG@10 per persona. The full engine’s macro NDCG@10 is higher, its AUC is lower.",
        "Only companies on five job-board vendors (Greenhouse, Lever, Ashby, Workable, SmartRecruiters) are covered.",
        "Free hosting: the API sleeps after 15 minutes idle, so the first request can take about a minute.",
        "No e-mail verification, password reset or multi-factor authentication yet.",
        "The semantic layer needs more memory than a free 512 MB instance, so production runs the lexical engine.",
      ],
      fr: [
        "L’évaluation repose uniquement sur des labels automatiques. L’évaluation annotée par des humains n’a pas commencé : elle demande des annotateurs.",
        "Sur le benchmark public, aucune méthode ne bat BM25 de façon significative en NDCG@10 par persona. Le moteur complet a le meilleur NDCG@10 moyen, mais une AUC plus faible.",
        "Seules les entreprises utilisant cinq fournisseurs de job boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters) sont couvertes.",
        "Hébergement gratuit : l’API se met en veille après 15 minutes d’inactivité, la première requête peut prendre environ une minute.",
        "Pas encore de vérification d’e-mail, de réinitialisation de mot de passe ni d’authentification multifacteur.",
        "La couche sémantique demande plus de mémoire qu’une instance gratuite de 512 Mo : la production utilise le moteur lexical.",
      ],
    },
    contributions: {
      en: "I directed the design and the AI-assisted development of the project: what it should do, which trade-offs to accept, and how to judge whether the ranking works. The code was produced with AI coding assistants under that direction, so I don’t claim to have hand-written every component.",
      fr: "J’ai piloté la conception et le développement assisté par IA du projet : ce qu’il devait faire, les compromis à accepter et la manière de juger si le classement fonctionne. Le code a été produit avec des assistants de programmation IA sous cette direction ; je ne prétends pas avoir écrit chaque composant à la main.",
    },
    aiDisclosure: {
      en: "Built with AI-assisted development, directed and reviewed by me.",
      fr: "Développé avec assistance IA, sous ma direction et ma relecture.",
    },
    dataProvenance: {
      en: "Postings come from public job-board APIs that companies publish for this purpose. Benchmark labels are machine proxy labels derived from job titles (hidden from the methods); queries are synthetic personas.",
      fr: "Les offres viennent des API publiques que les entreprises publient à cet effet. Les labels du benchmark sont dérivés automatiquement des intitulés (cachés aux méthodes) ; les requêtes sont des personas synthétiques.",
    },
    benchmark: {
      date: "2026-12-03",
      corpus: { en: "6,445 public postings (test split), 5 synthetic personas, machine proxy labels", fr: "6 445 offres publiques (split de test), 5 personas synthétiques, labels automatiques" },
      source: `${IH_REPO}/blob/main/docs/benchmarks/PUBLIC_RESULTS_EMBEDDINGS.md`,
      rows: [
        { method: "bm25", label: { en: "BM25", fr: "BM25" }, family: "lexical", p10: 0.74, r20: 0.044, ndcg10: 0.816, mrr: 0.9, auc: 0.83 },
        { method: "tfidf", label: { en: "TF-IDF", fr: "TF-IDF" }, family: "lexical", p10: 0.74, r20: 0.045, ndcg10: 0.783, mrr: 0.9, auc: 0.842 },
        { method: "lexical", label: { en: "BM25 + TF-IDF", fr: "BM25 + TF-IDF" }, family: "lexical", p10: 0.8, r20: 0.044, ndcg10: 0.817, mrr: 0.9, auc: 0.836 },
        { method: "full", label: { en: "Full engine", fr: "Moteur complet" }, family: "engine", p10: 0.84, r20: 0.046, ndcg10: 0.865, mrr: 0.9, auc: 0.793 },
        { method: "skill_overlap", label: { en: "Skill overlap only", fr: "Compétences seules" }, family: "baseline", p10: 0.4, r20: 0.021, ndcg10: 0.485, mrr: 0.622, auc: 0.708 },
        { method: "emb_max", label: { en: "Embeddings (max pooling)", fr: "Embeddings (max pooling)" }, family: "semantic", p10: 0.54, r20: 0.026, ndcg10: 0.631, mrr: 0.867, auc: 0.785 },
        { method: "emb_mean", label: { en: "Embeddings (mean pooling)", fr: "Embeddings (mean pooling)" }, family: "semantic", p10: 0.52, r20: 0.031, ndcg10: 0.586, mrr: 0.85, auc: 0.758 },
        { method: "rrf_max", label: { en: "RRF hybrid (max)", fr: "RRF hybride (max)" }, family: "hybrid", p10: 0.74, r20: 0.039, ndcg10: 0.823, mrr: 0.9, auc: 0.841 },
        { method: "rrf_mean", label: { en: "RRF hybrid (mean)", fr: "RRF hybride (mean)" }, family: "hybrid", p10: 0.8, r20: 0.041, ndcg10: 0.825, mrr: 0.9, auc: 0.841 },
      ],
    },
    related: ["rough-volatility"],
    interactive: ["architecture", "ranking-demo", "benchmark"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProject = projects.find((p) => p.featured) ?? projects[0]!;
