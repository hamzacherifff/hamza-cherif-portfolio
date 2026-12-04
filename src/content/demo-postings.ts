import type { Persona, Posting } from "@/lib/matching";

/**
 * SYNTHETIC data for the ranking demo. These postings and candidates do not exist; they are
 * written to make the behaviour of each scoring component visible. Not production data.
 */
export const demoPostings: Posting[] = [
  {
    id: "p1",
    title: "Machine Learning Intern, Search Ranking",
    company: "Synthetic Co. A",
    text: "Machine learning intern on search ranking. Train and evaluate ranking models, information retrieval, embeddings, offline evaluation with NDCG. Python, PyTorch, SQL. Start date: September 2027.",
    skills: ["python", "pytorch", "sql"],
    domain: "ml",
    start: "2027-09",
    startEvidence: "Start date: September 2027.",
  },
  {
    id: "p2",
    title: "Data Science Intern, Forecasting",
    company: "Synthetic Co. B",
    text: "Data science intern building forecasting models and statistical analyses of sales data. Python, pandas, SQL, machine learning, dashboards. Internship starting in January 2027.",
    skills: ["python", "pandas", "sql"],
    domain: "data",
    start: "2027-01",
    startEvidence: "Internship starting in January 2027.",
  },
  {
    id: "p3",
    title: "Backend Engineering Intern",
    company: "Synthetic Co. C",
    text: "Backend engineering intern working on REST APIs with FastAPI and PostgreSQL, Docker deployment and automated tests. Python required.",
    skills: ["python", "fastapi", "postgresql", "docker"],
    domain: "software",
    start: null,
  },
  {
    id: "p4",
    title: "NLP Research Intern",
    company: "Synthetic Co. D",
    text: "Research internship in natural language processing: text classification, sentence embeddings, retrieval augmented generation, machine learning experiments in Python. Start date: April 2027.",
    skills: ["python", "nlp", "pytorch"],
    domain: "ml",
    start: "2027-04",
    startEvidence: "Start date: April 2027.",
  },
  {
    id: "p5",
    title: "Quantitative Research Intern",
    company: "Synthetic Co. E",
    text: "Quantitative research intern: Monte Carlo simulation, option pricing, statistics and time series in Python and C++. Start date: June 2027.",
    skills: ["python", "c++", "statistics"],
    domain: "quant",
    start: "2027-06",
    startEvidence: "Start date: June 2027.",
  },
  {
    id: "p6",
    title: "Product Analyst Intern",
    company: "Synthetic Co. F",
    text: "Product analyst intern: user research, product metrics, A/B tests and SQL dashboards with the product team.",
    skills: ["sql", "analytics"],
    domain: "product",
    start: null,
  },
  {
    id: "p7",
    title: "Data Engineering Intern, Pipelines",
    company: "Synthetic Co. G",
    text: "Data engineering intern building data pipelines and ingestion jobs, orchestration, SQL, Python, cloud data warehouse. Internship starting from May 2027.",
    skills: ["python", "sql", "airflow"],
    domain: "data",
    start: "2027-05",
    startEvidence: "Internship starting from May 2027.",
  },
];

export const demoPersonas: Persona[] = [
  {
    id: "ml",
    label: { en: "ML / AI student", fr: "Étudiant ML / IA" },
    query: "machine learning ranking retrieval embeddings nlp python evaluation",
    skills: ["python", "pytorch", "nlp", "sql"],
    domains: ["ml", "data"],
    availableFrom: "2027-04",
  },
  {
    id: "data",
    label: { en: "Data analytics student", fr: "Étudiant data analytics" },
    query: "data analysis statistics sql dashboards forecasting python pipelines",
    skills: ["python", "sql", "pandas", "statistics"],
    domains: ["data", "product"],
    availableFrom: "2027-04",
  },
  {
    id: "backend",
    label: { en: "Backend software student", fr: "Étudiant backend" },
    query: "backend api fastapi postgresql docker tests python",
    skills: ["python", "fastapi", "postgresql", "docker"],
    domains: ["software"],
    availableFrom: "2027-04",
  },
];
