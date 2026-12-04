"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { skillGroups, type Skill } from "@/content/skills";
import { evidence } from "@/content/evidence";
import { href } from "@/lib/site";

const byId = new Map(evidence.map((e) => [e.id, e]));

function kindDot(kind: string) {
  if (kind === "work") return "bg-fg";
  if (kind === "project") return "bg-accent";
  if (kind === "research") return "border border-accent";
  return "border border-fg";
}

/** Skills → evidence. Selecting a skill shows where it was used; skills without public evidence say so. */
export function SkillsEvidence({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const s = d.skillsSection;
  const [selected, setSelected] = useState<Skill>(skillGroups[0]!.skills[0]!);
  const items = selected.evidence.map((id) => byId.get(id)!).filter(Boolean);

  return (
    <MotionConfig reducedMotion="user">
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-7 lg:col-span-7">
          {skillGroups.map((g) => (
            <div key={g.id} className="grid gap-3 border-t border-line pt-5 sm:grid-cols-[10rem_1fr]">
              <h3 className="eyebrow pt-2">{g.label[locale]}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((sk) => {
                  const on = selected.name === sk.name;
                  const kinds = [...new Set(sk.evidence.map((id) => byId.get(id)?.kind))];
                  return (
                    <li key={sk.name}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSelected(sk)}
                        className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-all duration-300 active:scale-[0.97] ${
                          on ? "border-accent bg-accent-soft text-fg" : sk.evidence.length ? "border-line text-fg hover:border-line-strong" : "border-dashed border-line text-muted hover:border-line-strong"
                        }`}
                      >
                        {sk.name}
                        <span className="flex gap-0.5" aria-hidden>
                          {kinds.map((k) => (
                            <span key={k} className={`size-1.5 rounded-full ${kindDot(k ?? "")}`} />
                          ))}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted" aria-label="Legend">
            {(["work", "project", "research", "education"] as const).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${kindDot(k)}`} aria-hidden />
                {s.legend[k]}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.5rem] border border-line bg-raised p-6 lg:sticky lg:top-24" aria-live="polite">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-medium tracking-tight">{selected.name}</h3>
              <span className="font-mono text-[11px] text-muted uppercase">
                {s.evidence} · {items.length}
              </span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {items.length === 0 ? (
                  <p className="mt-5 rounded-xl border border-dashed border-line p-4 text-sm text-muted">{s.noEvidence}</p>
                ) : (
                  <ul className="mt-5 flex flex-col divide-y divide-line">
                    {items.map((e) => (
                      <li key={e.id}>
                        <Link href={href(locale, e.href)} className="group flex items-start gap-3 py-3">
                          <span className={`mt-1.5 size-2 shrink-0 rounded-full ${kindDot(e.kind)}`} aria-hidden />
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] leading-snug group-hover:text-accent">{e.title[locale]}</span>
                            <span className="mt-0.5 block font-mono text-[11px] text-muted">
                              {d.search.kinds[e.kind]}
                              {e.org ? ` · ${e.org}` : ""}
                              {e.aiAssisted ? ` · ${d.search.aiAssisted}` : ""}
                            </span>
                          </span>
                          <ArrowUpRight className="mt-1 size-4 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("evidence-query", { detail: selected.query }))}
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg"
            >
              <Search className="size-3.5" aria-hidden />
              {s.searchIt}: “{selected.query}”
            </button>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
