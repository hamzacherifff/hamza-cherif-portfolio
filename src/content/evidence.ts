import type { L } from "@/i18n/config";

/**
 * The searchable evidence index behind “Search my work” and the skills panel.
 * One document = one verifiable thing I did or am doing. Text comes from the CVs and
 * the public Internship Hunter AI repository; nothing is added for keyword effect.
 */
export type EvidenceKind = "work" | "project" | "research" | "education" | "development" | "personal";

export type Evidence = {
  id: string;
  kind: EvidenceKind;
  title: L;
  org: string;
  when: L;
  text: L;
  /** Language-neutral terms (technologies, acronyms) indexed in both languages. */
  terms: string[];
  /** Path without locale prefix. */
  href: string;
  aiAssisted?: boolean;
  status?: "past" | "present" | "upcoming" | "conditional" | "pending";
};

export const evidence: Evidence[] = [
  {
    id: "axodyn-onboarding",
    kind: "work",
    org: "AXODYN",
    when: { en: "2026", fr: "2026" },
    title: { en: "New-hire documents generated from the CRM", fr: "Documents d’embauche générés depuis le CRM" },
    text: {
      en: "Automated new-hire document generation through the BoondManager CRM API for the HR team. Processing time went from 15 to 20 minutes to a few seconds per hire. Business process automation with Python.",
      fr: "Automatisation de la génération des documents d’embauche via l’API CRM BoondManager pour l’équipe RH. Le temps de traitement est passé de 15 à 20 minutes à quelques secondes par recrutement. Automatisation des processus métiers avec Python.",
    },
    terms: ["python", "api", "crm", "boondmanager", "hr", "automation", "rest"],
    href: "/experience/axodyn",
    status: "past",
  },
  {
    id: "axodyn-kpi",
    kind: "work",
    org: "AXODYN",
    when: { en: "2026", fr: "2026" },
    title: { en: "Automated KPI reporting pipeline", fr: "Pipeline automatisé de reporting KPI" },
    text: {
      en: "Built an automated KPI reporting pipeline for the sales team with Python, REST APIs and Power Automate, covering 20 employees, 5 agencies and 17 commercial action types. Data pipeline, reporting and business impact.",
      fr: "Création d’un pipeline automatisé de reporting KPI pour l’équipe commerciale avec Python, des API REST et Power Automate, couvrant 20 collaborateurs, 5 agences et 17 types d’actions commerciales. Pipeline de données, reporting et impact métier.",
    },
    terms: ["python", "rest", "api", "power automate", "kpi", "data pipeline", "sales", "reporting"],
    href: "/experience/axodyn",
    status: "past",
  },
  {
    id: "axodyn-prospecting",
    kind: "work",
    org: "AXODYN",
    when: { en: "2026", fr: "2026" },
    title: { en: "Prospecting app with reply detection", fr: "Application de prospection avec détection des réponses" },
    text: {
      en: "Developed a Python and Streamlit prospecting application using the Microsoft Graph API and OAuth2, with e-mail reply detection and automated follow-ups, refined through user feedback.",
      fr: "Développement d’une application de prospection Python et Streamlit avec Microsoft Graph API et OAuth2, détection des réponses aux e-mails et relances automatisées, améliorée selon les retours utilisateurs.",
    },
    terms: ["python", "streamlit", "microsoft graph", "oauth2", "api", "sales", "automation", "email"],
    href: "/experience/axodyn",
    status: "past",
  },
  {
    id: "ih-ingestion",
    kind: "project",
    org: "Internship Hunter AI",
    when: { en: "Dec. 2026", fr: "Déc. 2026" },
    title: { en: "Asynchronous ingestion from 122 job boards", fr: "Collecte asynchrone sur 122 job boards" },
    text: {
      en: "Data pipeline that collects internships from official job-board APIs (Greenhouse, Lever, Ashby, Workable, SmartRecruiters) every six hours: asynchronous requests with per-host limits and retries, normalisation, cross-source deduplication and expiry, stored in PostgreSQL.",
      fr: "Pipeline de données qui collecte les stages via les API officielles des job boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters) toutes les six heures : requêtes asynchrones limitées par hôte, reprises, normalisation, dédoublonnage entre sources et expiration, stockage dans PostgreSQL.",
    },
    terms: ["python", "async", "httpx", "data pipeline", "postgresql", "github actions", "deduplication", "api"],
    href: "/work/internship-hunter-ai#architecture",
    aiAssisted: true,
    status: "present",
  },
  {
    id: "ih-ranking",
    kind: "project",
    org: "Internship Hunter AI",
    when: { en: "Dec. 2026", fr: "Déc. 2026" },
    title: { en: "Explainable ranking engine", fr: "Moteur de classement explicable" },
    text: {
      en: "Recommendation engine combining BM25 and TF-IDF relevance, a skill taxonomy, domain fit and rule-based eligibility checks that quote the posting’s own sentence. Information retrieval and NLP with an explanation for every score, and optional semantic embeddings.",
      fr: "Moteur de recommandation combinant pertinence BM25 et TF-IDF, taxonomie de compétences, adéquation au domaine et contrôles d’éligibilité qui citent la phrase de l’offre. Recherche d’information et NLP avec une explication pour chaque score, et des embeddings sémantiques optionnels.",
    },
    terms: ["bm25", "tf-idf", "nlp", "information retrieval", "recommendation", "machine learning", "python", "embeddings", "ranking"],
    href: "/work/internship-hunter-ai#ranking",
    aiAssisted: true,
    status: "present",
  },
  {
    id: "ih-evaluation",
    kind: "project",
    org: "Internship Hunter AI",
    when: { en: "Dec. 2026", fr: "Déc. 2026" },
    title: { en: "Ranking benchmark on 6,445 postings", fr: "Benchmark de classement sur 6 445 offres" },
    text: {
      en: "Benchmarked BM25, TF-IDF, semantic embeddings and hybrid ranking with Reciprocal Rank Fusion on 6,445 public postings and five synthetic personas, using NDCG, AUC, bootstrap confidence intervals and machine-generated labels. Evaluation and statistics.",
      fr: "Comparaison de BM25, TF-IDF, des embeddings sémantiques et du classement hybride par Reciprocal Rank Fusion sur 6 445 offres publiques et cinq personas synthétiques, avec NDCG, AUC, intervalles de confiance bootstrap et labels générés automatiquement. Évaluation et statistiques.",
    },
    terms: ["ndcg", "auc", "bootstrap", "evaluation", "benchmark", "embeddings", "rrf", "machine learning", "statistics", "bm25"],
    href: "/work/internship-hunter-ai#evaluation",
    aiAssisted: true,
    status: "present",
  },
  {
    id: "ih-platform",
    kind: "project",
    org: "Internship Hunter AI",
    when: { en: "Dec. 2026", fr: "Déc. 2026" },
    title: { en: "Deployed multi-user platform", fr: "Plateforme multi-utilisateur déployée" },
    text: {
      en: "FastAPI backend and Next.js web app with accounts, résumé parsing and application tracking, deployed on free tiers (Vercel, Render, Neon PostgreSQL) with Docker and GitHub Actions CI. Validated by 92 PostgreSQL tests and 14 production checks.",
      fr: "Backend FastAPI et application web Next.js avec comptes, analyse de CV et suivi des candidatures, déployés sur des offres gratuites (Vercel, Render, Neon PostgreSQL) avec Docker et une CI GitHub Actions. Validé par 92 tests PostgreSQL et 14 vérifications en production.",
    },
    terms: ["fastapi", "next.js", "postgresql", "pgvector", "docker", "github actions", "vercel", "tests", "deployment", "api", "python"],
    href: "/work/internship-hunter-ai#deployment",
    aiAssisted: true,
    status: "present",
  },
  {
    id: "research-rbergomi",
    kind: "research",
    org: "IMT Nord Europe",
    when: { en: "2026 – present", fr: "2026 – en cours" },
    title: { en: "Neural surrogate of the rough Bergomi model", fr: "Substitut neuronal du modèle rough Bergomi" },
    text: {
      en: "Ongoing group research project on rough volatility and Monte Carlo methods for option pricing. I contribute to the deep learning component: a neural-network surrogate whose accuracy and computational efficiency will be benchmarked.",
      fr: "Projet de recherche en groupe, en cours, sur la volatilité rugueuse et les méthodes de Monte Carlo pour la valorisation d’options. Je contribue au volet deep learning : un modèle de substitution neuronal dont la précision et l’efficacité seront évaluées.",
    },
    terms: ["deep learning", "neural network", "monte carlo", "machine learning", "finance", "option pricing", "research", "time series"],
    href: "/research",
    status: "present",
  },
  {
    id: "imt-coursework",
    kind: "education",
    org: "IMT Nord Europe",
    when: { en: "2025 – 2028", fr: "2025 – 2028" },
    title: { en: "Engineering degree, Data Science & AI", fr: "Diplôme d’ingénieur, Data Science et IA" },
    text: {
      en: "Coursework in machine learning, probabilistic modelling, Monte Carlo methods, optimisation, data mining and similarity search. CGPA 3.43 out of 4.0.",
      fr: "Cours de machine learning, modélisation probabiliste, méthodes de Monte Carlo, optimisation, fouille de données et recherche de similarités. GPA 3,43 sur 4,0.",
    },
    terms: ["machine learning", "statistics", "monte carlo", "optimisation", "data mining", "similarity search", "probabilistic"],
    href: "/about#education",
    status: "present",
  },
  {
    id: "uci-exchange",
    kind: "education",
    org: "UC Irvine",
    when: { en: "Jan. – Mar. 2027", fr: "Janv. – mars 2027" },
    title: { en: "Upcoming exchange: Data Analytics for Business", fr: "Échange à venir : Data Analytics for Business" },
    text: {
      en: "Upcoming academic exchange at the University of California, Irvine, in the ACP Data Analytics for Business programme. Analytics applied to business decisions, in the United States.",
      fr: "Échange académique à venir à l’University of California, Irvine, dans le programme ACP Data Analytics for Business. Analyse de données au service des décisions métier, aux États-Unis.",
    },
    terms: ["data analytics", "business", "international", "california"],
    href: "/about#education",
    status: "upcoming",
  },
  {
    id: "nowcode-apps",
    kind: "work",
    org: "NowCode IT",
    when: { en: "2025", fr: "2025" },
    title: { en: "Web apps and workflows for clients", fr: "Applications web et workflows pour des clients" },
    text: {
      en: "Developed web applications and automated workflows for industrial and education clients using Bubble and external APIs, in Casablanca. Early hands-on software development and client work.",
      fr: "Développement d’applications web et de processus automatisés pour des clients industriels et éducatifs, avec Bubble et des API externes, à Casablanca. Premières expériences concrètes de développement et de travail client.",
    },
    terms: ["bubble", "no-code", "api", "automation", "workflows", "clients"],
    href: "/experience#nowcode-it",
    status: "past",
  },
  {
    id: "nowcode-preorder",
    kind: "work",
    org: "NowCode IT",
    when: { en: "2025", fr: "2025" },
    title: { en: "Pre-order management system", fr: "Système de gestion des précommandes" },
    text: {
      en: "Designed a pre-order system integrating bookings, administrative validation, automated e-mails and data modelling. A business process turned into software.",
      fr: "Conception d’un système de précommande intégrant réservations, validation administrative, e-mails automatisés et modélisation des données. Un processus métier transformé en logiciel.",
    },
    terms: ["bubble", "data modelling", "automation", "email", "process"],
    href: "/experience#nowcode-it",
    status: "past",
  },
  {
    id: "mckinsey-forward",
    kind: "development",
    org: "McKinsey & Company",
    when: { en: "2026", fr: "2026" },
    title: { en: "McKinsey Forward Program", fr: "McKinsey Forward Program" },
    text: {
      en: "McKinsey Forward Program, 2026. Coursework completed, certificate pending. Professional development alongside engineering studies, with an interest in consulting and business strategy.",
      fr: "McKinsey Forward Program, 2026. Formation terminée, certificat en attente. Formation complémentaire en parallèle des études d’ingénieur, avec un intérêt pour le conseil et la stratégie.",
    },
    terms: ["consulting", "business", "strategy"],
    href: "/about#development",
    status: "pending",
  },
  {
    id: "languages",
    kind: "personal",
    org: "",
    when: { en: "", fr: "" },
    title: { en: "Five languages, four countries", fr: "Cinq langues, quatre pays" },
    text: {
      en: "Arabic and French native, English bilingual (TOEIC 960/990), Spanish B2, Italian B1. Grew up partly in Riyadh, studies in France, an internship in Casablanca and an upcoming exchange in California. International communication.",
      fr: "Arabe et français langues maternelles, anglais bilingue (TOEIC 960/990), espagnol B2, italien B1. Une partie de l’enfance à Riyad, des études en France, un stage à Casablanca et un échange à venir en Californie. Communication internationale.",
    },
    terms: ["international", "english", "arabic", "french", "spanish", "italian", "communication"],
    href: "/about#languages",
  },
  {
    id: "volunteering",
    kind: "personal",
    org: "Éveil de l’Enfant",
    when: { en: "Since 2021", fr: "Depuis 2021" },
    title: { en: "Volunteering with children with learning difficulties", fr: "Bénévolat auprès d’enfants en difficulté d’apprentissage" },
    text: {
      en: "Volunteer at Éveil de l’Enfant in Tunisia since 2021, supporting children with learning difficulties.",
      fr: "Bénévole à l’Éveil de l’Enfant en Tunisie depuis 2021, en soutien scolaire auprès d’enfants en difficulté d’apprentissage.",
    },
    terms: ["volunteering", "tunisia", "education"],
    href: "/about#beyond",
  },
  {
    id: "swimming",
    kind: "personal",
    org: "",
    when: { en: "", fr: "" },
    title: { en: "Competitive swimming", fr: "Natation en compétition" },
    text: {
      en: "Competitive swimming at regional and national levels in Saudi Arabia.",
      fr: "Natation en compétition aux niveaux régional et national en Arabie saoudite.",
    },
    terms: ["swimming", "sport", "discipline"],
    href: "/about#beyond",
  },
];

export type Lens = { id: string; label: L; query: L };

/** Preset queries. They are ordinary queries: the visitor can edit them. */
export const lenses: Lens[] = [
  {
    id: "ai",
    label: { en: "AI / ML engineering", fr: "Ingénierie IA / ML" },
    query: { en: "machine learning ranking retrieval embeddings evaluation python", fr: "machine learning classement recherche embeddings évaluation python" },
  },
  {
    id: "data",
    label: { en: "Data science", fr: "Data science" },
    query: { en: "data pipeline statistics benchmark monte carlo probabilistic", fr: "pipeline données statistiques benchmark monte carlo probabiliste" },
  },
  {
    id: "consulting",
    label: { en: "Consulting & business", fr: "Conseil & métier" },
    query: { en: "business process automation kpi reporting users consulting international", fr: "processus métier automatisation kpi reporting utilisateurs conseil international" },
  },
  {
    id: "software",
    label: { en: "Software engineering", fr: "Génie logiciel" },
    query: { en: "api fastapi postgresql docker deployment tests", fr: "api fastapi postgresql docker déploiement tests" },
  },
];
