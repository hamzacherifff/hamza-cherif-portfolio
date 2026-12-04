"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale, L } from "@/i18n/config";
import { getDictionary } from "@/i18n";

type Node = { id: string; label: string; sub: L; x: number; y: number; what: L; why: L; tech: string };

/**
 * Verified against the public repository (docs/ARCHITECTURE.md, render.yaml,
 * .github/workflows/ingest.yml, PROJECT_STATUS.md) on 2026-12-04.
 */
const nodes: Node[] = [
  {
    id: "cron",
    label: "GitHub Actions",
    sub: { en: "every 6 h", fr: "toutes les 6 h" },
    x: 220,
    y: 14,
    what: { en: "Runs the ingestion command on a schedule (cron 17 */6 * * *) against the production database.", fr: "Lance la commande de collecte selon un planning (cron 17 */6 * * *) sur la base de production." },
    why: { en: "Free scheduled compute; ingestion only fetches the sources that are due, so frequent runs stay cheap.", fr: "Du calcul planifié gratuit ; la collecte ne récupère que les sources « dues », des passages fréquents restent donc peu coûteux." },
    tech: "GitHub Actions",
  },
  {
    id: "boards",
    label: "Job-board APIs",
    sub: { en: "122 boards · 5 vendors", fr: "122 boards · 5 fournisseurs" },
    x: 14,
    y: 124,
    what: { en: "Public APIs that companies publish for their job boards: Greenhouse, Lever, Ashby, Workable, SmartRecruiters.", fr: "API publiques que les entreprises publient pour leurs offres : Greenhouse, Lever, Ashby, Workable, SmartRecruiters." },
    why: { en: "Official, structured, permitted. No scraping, logins or CAPTCHAs.", fr: "Officielles, structurées, autorisées. Pas de scraping, de connexion ni de CAPTCHA." },
    tech: "REST / JSON",
  },
  {
    id: "ingest",
    label: "Ingestion",
    sub: { en: "async collector", fr: "collecteur async" },
    x: 220,
    y: 124,
    what: { en: "Fetches every due board concurrently, with a per-host concurrency limit, a minimum interval per host, retries with backoff and Retry-After honoured.", fr: "Récupère en parallèle chaque board dû, avec limite de concurrence et intervalle minimal par hôte, reprises avec backoff et respect de Retry-After." },
    why: { en: "Hundreds of slow HTTP responses: asynchronous I/O is where async genuinely helps.", fr: "Des centaines de réponses HTTP lentes : c’est là que l’asynchrone aide vraiment." },
    tech: "Python · httpx · asyncio",
  },
  {
    id: "normalise",
    label: "Normalise + dedup",
    sub: { en: "canonical key", fr: "clé canonique" },
    x: 426,
    y: 124,
    what: { en: "Filters internship-like titles, converts HTML to text, detects country, remote and dates, then merges duplicates by sha256(company | title | location) and expires closed postings.", fr: "Filtre les intitulés de stage, convertit le HTML en texte, détecte pays, télétravail et dates, fusionne les doublons par sha256(entreprise | intitulé | lieu) et expire les offres fermées." },
    why: { en: "The same internship appears on several boards; an empty listing can be a vendor incident, so expiry waits for a second empty run.", fr: "Une même offre apparaît sur plusieurs boards ; une liste vide peut être un incident, l’expiration attend donc un second passage vide." },
    tech: "Python",
  },
  {
    id: "db",
    label: "PostgreSQL",
    sub: { en: "+ pgvector · Neon", fr: "+ pgvector · Neon" },
    x: 704,
    y: 206,
    what: { en: "Stores companies, sources, postings and every user’s data. Postings can carry a 384-dimension embedding.", fr: "Stocke entreprises, sources, offres et les données de chaque utilisateur. Les offres peuvent porter un embedding de dimension 384." },
    why: { en: "One database for relational data and vectors. Tests also run on SQLite for speed, and the full suite runs on PostgreSQL.", fr: "Une seule base pour les données relationnelles et les vecteurs. Les tests tournent aussi sur SQLite pour la vitesse, et la suite complète sur PostgreSQL." },
    tech: "PostgreSQL 16 · pgvector · Neon (Frankfurt)",
  },
  {
    id: "browser",
    label: "Browser",
    sub: { en: "the user", fr: "l’utilisateur" },
    x: 14,
    y: 290,
    what: { en: "Talks to a single origin; session cookies are first-party and HttpOnly.", fr: "Ne parle qu’à une seule origine ; les cookies de session sont first-party et HttpOnly." },
    why: { en: "HttpOnly cookies can’t be read by injected scripts, unlike tokens in local storage.", fr: "Un cookie HttpOnly ne peut pas être lu par un script injecté, contrairement à un jeton en local storage." },
    tech: "HTTPS",
  },
  {
    id: "web",
    label: "Next.js web app",
    sub: { en: "Vercel", fr: "Vercel" },
    x: 220,
    y: 290,
    what: { en: "Static page shells; data is fetched client-side through /api/*, which the Next.js server proxies to the API.", fr: "Des pages statiques ; les données sont chargées côté client via /api/*, que le serveur Next.js relaie vers l’API." },
    why: { en: "One origin for the browser means no CORS in production and first-party cookies.", fr: "Une seule origine pour le navigateur : pas de CORS en production et des cookies first-party." },
    tech: "Next.js · TypeScript · Tailwind CSS",
  },
  {
    id: "api",
    label: "FastAPI",
    sub: { en: "Render", fr: "Render" },
    x: 426,
    y: 290,
    what: { en: "REST API under /api: accounts, profiles, résumé parsing, feedback, applications and recommendations. Input validated by pydantic.", fr: "API REST sous /api : comptes, profils, analyse de CV, feedback, candidatures et recommandations. Entrées validées par pydantic." },
    why: { en: "Short database work and CPU-bound ranking: synchronous routes in a thread pool are simpler and just as fast here.", fr: "Des accès base courts et un classement limité par le CPU : des routes synchrones dans un pool de threads sont plus simples, et aussi rapides ici." },
    tech: "Python · FastAPI · SQLAlchemy · Render (Frankfurt)",
  },
  {
    id: "engine",
    label: "Matching engine",
    sub: { en: "per request", fr: "à chaque requête" },
    x: 426,
    y: 392,
    what: { en: "Ranks up to 3,000 active postings against the profile on every request: BM25 + TF-IDF, skills, domain fit, eligibility checks with quotes, feedback.", fr: "Classe jusqu’à 3 000 offres actives selon le profil, à chaque requête : BM25 + TF-IDF, compétences, domaine, éligibilité avec citations, feedback." },
    why: { en: "Profiles change at any time; with cached text analysis a request takes well under a second, so precomputing scores isn’t worth it.", fr: "Les profils changent à tout moment ; avec l’analyse de texte en cache, une requête prend bien moins d’une seconde : précalculer ne vaut pas le coût." },
    tech: "Pure Python",
  },
];

const edges: [string, string, string?][] = [
  ["cron", "ingest"],
  ["boards", "ingest"],
  ["ingest", "normalise"],
  ["normalise", "db"],
  ["browser", "web"],
  ["web", "api", "/api"],
  ["api", "db"],
  ["api", "engine"],
];

const NW = 178;
const NH = 58;

function edgePath(a: Node, b: Node) {
  const ax = a.x + NW / 2;
  const ay = a.y + NH / 2;
  const bx = b.x + NW / 2;
  const by = b.y + NH / 2;
  if (Math.abs(ay - by) < 2) return `M${a.x + NW} ${ay}H${b.x}`;
  if (Math.abs(ax - bx) < 2) return `M${ax} ${a.y + NH}V${b.y}`;
  const sx = a.x + NW;
  const ex = b.x;
  const mid = (sx + ex) / 2;
  return `M${sx} ${ay}C${mid} ${ay} ${mid} ${by} ${ex} ${by}`;
}

export function ArchitectureDiagram({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).architecture;
  const [sel, setSel] = useState("engine");
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const current = byId.get(sel)!;
  const linked = new Set(edges.filter(([a, b]) => a === sel || b === sel).flatMap(([a, b]) => [a, b]));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="overflow-x-auto rounded-[1.5rem] border border-line bg-bg" data-loop>
          <svg viewBox="0 0 900 470" className="block min-w-[640px]" role="img" aria-label={d.label}>
            <defs>
              <pattern id="arch-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.7" fill="var(--line)" />
              </pattern>
              <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L8 4L0 8z" fill="var(--line-strong)" />
              </marker>
            </defs>
            <rect width="900" height="470" fill="url(#arch-grid)" />
            <text x="14" y="104" fontSize="10" fill="var(--fg-faint)" fontFamily="var(--font-mono)" letterSpacing="1">
              {locale === "fr" ? "COLLECTE" : "INGESTION"}
            </text>
            <text x="14" y="272" fontSize="10" fill="var(--fg-faint)" fontFamily="var(--font-mono)" letterSpacing="1">
              {locale === "fr" ? "SERVICE" : "SERVING"}
            </text>
            {edges.map(([a, b, label]) => {
              const A = byId.get(a)!;
              const B = byId.get(b)!;
              const on = sel === a || sel === b;
              const p = edgePath(A, B);
              return (
                <g key={`${a}-${b}`}>
                  <path d={p} fill="none" stroke={on ? "var(--accent)" : "var(--line-strong)"} strokeWidth={on ? 1.6 : 1.2} markerEnd="url(#arr)" />
                  <path d={p} fill="none" stroke={on ? "var(--accent)" : "var(--fg-faint)"} strokeWidth="2" className="flow" opacity={on ? 0.9 : 0.35} />
                  {label && (
                    <text x={(A.x + NW + B.x) / 2} y={A.y + NH / 2 - 8} textAnchor="middle" fontSize="10" fill="var(--fg-muted)" fontFamily="var(--font-mono)">
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
            {nodes.map((n) => {
              const on = n.id === sel;
              const near = linked.has(n.id);
              return (
                <g key={n.id} onClick={() => setSel(n.id)} className="cursor-pointer" aria-hidden>
                  <rect
                    x={n.x}
                    y={n.y}
                    width={NW}
                    height={NH}
                    rx="12"
                    fill={on ? "var(--accent-soft)" : "var(--bg-raised)"}
                    stroke={on ? "var(--accent)" : near ? "var(--line-strong)" : "var(--line)"}
                    strokeWidth={on ? 1.6 : 1}
                    style={{ transition: "fill .3s, stroke .3s" }}
                  />
                  <text x={n.x + 14} y={n.y + 25} fontSize="14" fill="var(--fg)" fontFamily="var(--font-sans)" fontWeight="500">
                    {n.label}
                  </text>
                  <text x={n.x + 14} y={n.y + 43} fontSize="10.5" fill="var(--fg-muted)" fontFamily="var(--font-mono)">
                    {n.sub[locale]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-4">
          <p className="eyebrow mb-2" id="arch-list">
            {d.hint}
          </p>
          <div role="tablist" aria-labelledby="arch-list" className="flex flex-wrap gap-1.5">
            {nodes.map((n, i) => (
              <button
                key={n.id}
                role="tab"
                id={`arch-tab-${n.id}`}
                aria-selected={n.id === sel}
                aria-controls="arch-panel"
                tabIndex={n.id === sel ? 0 : -1}
                onClick={() => setSel(n.id)}
                onKeyDown={(e) => {
                  const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (!dir) return;
                  e.preventDefault();
                  const next = nodes[(i + dir + nodes.length) % nodes.length]!;
                  setSel(next.id);
                  document.getElementById(`arch-tab-${next.id}`)?.focus();
                }}
                className={`rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
                  n.id === sel ? "border-accent bg-accent-soft text-fg" : "border-line text-muted hover:text-fg"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div id="arch-panel" role="tabpanel" aria-labelledby={`arch-tab-${sel}`} className="rounded-[1.5rem] border border-line bg-raised p-6 lg:sticky lg:top-24">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <p className="font-mono text-[11px] text-muted uppercase">{current.sub[locale]}</p>
              <h3 className="mt-1 text-2xl font-medium tracking-tight">{current.label}</h3>
              <dl className="mt-5 flex flex-col gap-4 text-[14.5px] leading-relaxed">
                <div>
                  <dt className="eyebrow mb-1">{d.what}</dt>
                  <dd>{current.what[locale]}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1">{d.why}</dt>
                  <dd className="text-muted">{current.why[locale]}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1">{d.tech}</dt>
                  <dd className="font-mono text-[13px]">{current.tech}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1">{d.links}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {[...linked]
                      .filter((x) => x !== sel)
                      .map((x) => (
                        <button key={x} type="button" onClick={() => setSel(x)} className="rounded-full border border-line px-2.5 py-1 text-[12.5px] hover:border-accent">
                          {byId.get(x)!.label}
                        </button>
                      ))}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
