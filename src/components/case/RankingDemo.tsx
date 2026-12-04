"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { AlertTriangle, Check, HelpCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { demoPersonas, demoPostings } from "@/content/demo-postings";
import { rank, WEIGHTS, type Mode } from "@/lib/matching";

export function RankingDemo({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).demo;
  const [personaId, setPersonaId] = useState(demoPersonas[0]!.id);
  const [mode, setMode] = useState<Mode>("engine");
  const persona = demoPersonas.find((p) => p.id === personaId)!;

  const results = useMemo(() => rank(persona, demoPostings, mode), [persona, mode]);
  const other = useMemo(() => rank(persona, demoPostings, mode === "engine" ? "bm25" : "engine"), [persona, mode]);
  const otherRank = new Map(other.map((r, i) => [r.posting.id, i]));

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 360, damping: 34 }}>
      <div className="rounded-[1.5rem] border border-line bg-raised p-4 sm:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <fieldset>
            <legend className="eyebrow mb-2">{d.candidate}</legend>
            <div className="flex flex-wrap gap-1.5">
              {demoPersonas.map((p) => (
                <label
                  key={p.id}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                    p.id === personaId ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"
                  }`}
                >
                  <input type="radio" name="persona" value={p.id} checked={p.id === personaId} onChange={() => setPersonaId(p.id)} className="sr-only" />
                  {p.label[locale]}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="eyebrow mb-2">{d.method}</legend>
            <div className="inline-flex rounded-full border border-line p-1">
              {(["bm25", "engine"] as const).map((m) => (
                <label
                  key={m}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${mode === m ? "text-accent-ink" : "text-muted hover:text-fg"}`}
                >
                  <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} className="sr-only" />
                  {mode === m && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-accent" />}
                  <span className="relative">{m === "bm25" ? d.bm25 : d.engine}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <p className="mt-4 font-mono text-[11.5px] text-muted">
          query: “{persona.query}” · skills: {persona.skills.join(", ")} · available: {persona.availableFrom}
        </p>

        <LayoutGroup>
          <ol className="mt-5 flex flex-col gap-2" aria-live="polite">
            {results.map((r, i) => {
              const delta = (otherRank.get(r.posting.id) ?? i) - i;
              return (
                <motion.li layout key={r.posting.id} className="rounded-xl border border-line bg-bg p-4">
                  <div className="flex items-start gap-3">
                    <span className="w-6 pt-0.5 font-mono text-sm text-faint tabular-nums">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-medium tracking-tight">{r.posting.title}</p>
                        <p className="font-mono text-xs text-muted">
                          <span className="sr-only">{d.score}: </span>
                          <span className="text-lg text-fg tabular-nums">{r.score}</span>
                          <span className="ml-2 text-faint">({d.rankChange(delta)})</span>
                        </p>
                      </div>
                      <p className="text-[12.5px] text-muted">{r.posting.company}</p>

                      <div className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                        {r.components.map((c) => (
                          <div key={c.key} className="flex items-center gap-2 text-[12px]">
                            <span className="w-24 shrink-0 text-muted">
                              {d.components[c.key]}
                              {mode === "engine" && <span className="text-faint"> ·{WEIGHTS[c.key]}</span>}
                            </span>
                            {c.value === null ? (
                              <span className="font-mono text-[11px] text-faint italic">{d.unknown}</span>
                            ) : (
                              <>
                                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunken">
                                  <motion.span className="block h-full rounded-full bg-fg" initial={false} animate={{ width: `${Math.round(c.value * 100)}%` }} />
                                </span>
                                <span className="w-8 text-right font-mono text-[11px] tabular-nums">{c.value.toFixed(2)}</span>
                              </>
                            )}
                          </div>
                        ))}
                      </div>

                      {mode === "engine" && (
                        <div className="mt-3 flex flex-col gap-1 text-[12.5px]">
                          {r.posting.skills.length > 0 && (
                            <p className="text-muted">
                              <span className="text-fg">{d.matched}:</span> {r.matchedSkills.join(", ") || "—"} · <span className="text-fg">{d.missing}:</span> {r.missingSkills.join(", ") || "—"}
                            </p>
                          )}
                          <p className="flex items-start gap-1.5">
                            {r.eligibility === "issue" ? (
                              <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden />
                            ) : r.eligibility === "ok" ? (
                              <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                            ) : (
                              <HelpCircle className="mt-0.5 size-3.5 shrink-0 text-faint" aria-hidden />
                            )}
                            <span className={r.eligibility === "issue" ? "text-fg" : "text-muted"}>
                              {r.posting.startEvidence ? (
                                <>
                                  {d.evidence}: “{r.posting.startEvidence}”
                                  {r.eligibility === "issue" && <strong className="font-medium text-accent"> · {d.capped}</strong>}
                                </>
                              ) : (
                                d.noStart
                              )}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </LayoutGroup>
        <p className="mt-5 text-[12.5px] leading-relaxed text-muted">{d.weights}</p>
        <p className="mt-2 text-[12.5px] leading-relaxed text-faint">{d.disclaimer}</p>
      </div>
    </MotionConfig>
  );
}
