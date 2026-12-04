"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { LayoutGroup, MotionConfig, motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { evidence, lenses } from "@/content/evidence";
import { buildIndex, search, unknownTerms } from "@/lib/bm25";
import { href } from "@/lib/site";

const LIMIT = 6;

/** Signature interaction: the visitor queries the portfolio and watches it re-rank. */
export function EvidenceSearch({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).search;
  const [query, setQuery] = useState(lenses[0]!.query[locale]);
  const [showAll, setShowAll] = useState(false);
  const deferred = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(
    () =>
      buildIndex(
        evidence.map((e) => ({
          id: e.id,
          // terms are repeated so that technologies weigh like a title would
          text: `${e.title[locale]} ${e.org} ${e.text[locale]} ${e.terms.join(" ")} ${e.terms.join(" ")}`,
        })),
      ),
    [locale],
  );
  const byId = useMemo(() => new Map(evidence.map((e) => [e.id, e])), []);

  const results = useMemo(() => search(index, deferred).filter((r) => r.score > 0), [index, deferred]);
  const missing = useMemo(() => unknownTerms(index, deferred), [index, deferred]);
  const max = results[0]?.score ?? 1;
  const shown = showAll ? results : results.slice(0, LIMIT);
  const activeLens = lenses.find((l) => l.query[locale] === query)?.id;

  // Other components (skills panel) can run a query here.
  useEffect(() => {
    const onQuery = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      setQuery(q);
      setShowAll(false);
      document.getElementById("search")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    window.addEventListener("evidence-query", onQuery);
    return () => window.removeEventListener("evidence-query", onQuery);
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.9 }}>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="lg:sticky lg:top-24">
            <label htmlFor="evidence-q" className="eyebrow mb-3 block">
              {d.label}
            </label>
            <div className="group flex items-center gap-3 rounded-2xl border border-line-strong bg-raised px-4 transition-colors focus-within:border-accent">
              <Search className="size-4 shrink-0 text-muted" aria-hidden />
              <input
                id="evidence-q"
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowAll(false);
                }}
                placeholder={d.placeholder}
                autoComplete="off"
                spellCheck={false}
                aria-describedby="evidence-status"
                className="h-14 w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-faint"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="grid size-8 place-items-center rounded-full text-muted hover:bg-sunken hover:text-fg"
                  aria-label={d.clear}
                >
                  <X className="size-4" aria-hidden />
                </button>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className="eyebrow mb-3">{d.lenses}</legend>
              <div className="flex flex-wrap gap-2">
                {lenses.map((l) => {
                  const on = activeLens === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setQuery(l.query[locale]);
                        setShowAll(false);
                      }}
                      className={`rounded-full border px-3.5 py-2 text-sm transition-all duration-300 active:scale-[0.97] ${
                        on ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      {l.label[locale]}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <p className="mt-6 font-mono text-[11px] leading-relaxed text-faint">{d.params}</p>
          </form>
        </div>

        <div className="lg:col-span-8">
          <div id="evidence-status" role="status" aria-live="polite" className="mb-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-muted">
            <span>{deferred.trim() ? d.results(results.length) : d.idle}</span>
            {missing.length > 0 && deferred.trim() && (
              <span className="text-faint">
                {d.unknown} {missing.slice(0, 4).join(", ")}
              </span>
            )}
          </div>

          <LayoutGroup>
            <ol className="relative flex flex-col gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {shown.map((r, i) => {
                  const e = byId.get(r.id)!;
                  const pct = Math.round(Math.max(6, (r.score / max) * 100) * 10) / 10;
                  return (
                    <motion.li
                      layout="position"
                      key={r.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
                    >
                      <Link
                        href={href(locale, e.href)}
                        className="group grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-2 rounded-2xl border border-line bg-raised/60 p-4 transition-colors hover:border-line-strong hover:bg-raised sm:grid-cols-[2.75rem_1fr_9rem] sm:p-5"
                      >
                        <span className="pt-0.5 font-mono text-sm text-faint tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-muted uppercase">
                            <span>{d.kinds[e.kind]}</span>
                            {e.org && <span aria-hidden>·</span>}
                            {e.org && <span>{e.org}</span>}
                            {e.when[locale] && <span aria-hidden>·</span>}
                            {e.when[locale] && <span>{e.when[locale]}</span>}
                            {e.aiAssisted && <span className="rounded-full border border-line px-1.5 py-px normal-case">{d.aiAssisted}</span>}
                          </div>
                          <h3 className="mt-1.5 flex items-start gap-1 text-[17px] leading-snug font-medium tracking-tight">
                            {e.title[locale]}
                            <ArrowUpRight
                              className="mt-0.5 size-4 shrink-0 text-faint opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                              aria-hidden
                            />
                          </h3>
                          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{e.text[locale]}</p>
                        </div>
                        <div className="col-start-2 sm:col-start-3 sm:row-start-1">
                          <div className="flex items-baseline justify-between font-mono text-[11px] text-muted">
                            <span>{d.score}</span>
                            <span className="text-fg tabular-nums">{r.score.toFixed(2)}</span>
                          </div>
                          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-sunken" aria-hidden>
                            <motion.div className="h-full rounded-full bg-accent" initial={false} animate={{ width: `${pct}%` }} />
                          </div>
                          <p className="sr-only">{d.why}:</p>
                          <ul className="mt-2 flex flex-wrap gap-1" aria-label={d.why}>
                            {r.terms.slice(0, 4).map((t) => (
                              <li key={t.term} className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10.5px] text-fg">
                                {t.term} <span className="text-muted">+{t.contribution.toFixed(1)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Link>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ol>
          </LayoutGroup>

          {deferred.trim() && results.length === 0 && <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">{d.none}</p>}

          {results.length > LIMIT && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="mt-4 font-mono text-xs text-muted underline-offset-4 hover:text-fg hover:underline"
              aria-expanded={showAll}
            >
              {showAll ? "−" : `+ ${results.length - LIMIT}`}
            </button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
