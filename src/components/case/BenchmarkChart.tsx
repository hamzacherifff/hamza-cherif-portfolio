"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import type { BenchmarkRow } from "@/content/projects";

type Metric = "ndcg10" | "auc" | "p10" | "mrr";
const METRICS: Metric[] = ["ndcg10", "auc", "p10", "mrr"];

const familyColor: Record<BenchmarkRow["family"], string> = {
  engine: "var(--data-1)",
  lexical: "var(--data-2)",
  hybrid: "var(--data-3)",
  semantic: "var(--data-4)",
  baseline: "var(--line-strong)",
};

/** Real numbers from the public benchmark (macro-average over 5 personas). */
export function BenchmarkChart({ locale, rows, date, source }: { locale: Locale; rows: BenchmarkRow[]; date: string; source: string }) {
  const d = getDictionary(locale).bench;
  const [metric, setMetric] = useState<Metric>("ndcg10");
  const [asTable, setAsTable] = useState(false);
  const sorted = useMemo(() => [...rows].sort((a, b) => b[metric] - a[metric]), [rows, metric]);
  const bm25 = rows.find((r) => r.method === "bm25")![metric];
  const nf = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: 3, maximumFractionDigits: 3 });

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 300, damping: 32 }}>
      <div className="rounded-[1.5rem] border border-line bg-raised p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="eyebrow mb-2" id="metric-label">
              {d.metric}
            </p>
            <div role="radiogroup" aria-labelledby="metric-label" className="inline-flex flex-wrap rounded-full border border-line p-1">
              {METRICS.map((m) => (
                <label
                  key={m}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[12.5px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${metric === m ? "text-bg" : "text-muted hover:text-fg"}`}
                >
                  <input type="radio" name="bench-metric" value={m} checked={metric === m} onChange={() => setMetric(m)} className="sr-only" />
                  {metric === m && <motion.span layoutId="metric-pill" className="absolute inset-0 rounded-full bg-fg" />}
                  <span className="relative">{d.metrics[m].name}</span>
                </label>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setAsTable((t) => !t)} className="self-start rounded-full border border-line px-3 py-1.5 font-mono text-[12px] text-muted hover:text-fg">
            {asTable ? d.chart : d.table}
          </button>
        </div>
        <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-muted" aria-live="polite">
          <span className="text-fg">{d.metrics[metric].name}:</span> {d.metrics[metric].help}
        </p>

        {asTable ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <caption className="sr-only">
                {d.date} {date}
              </caption>
              <thead className="font-mono text-[11px] text-muted uppercase">
                <tr className="border-b border-line">
                  <th scope="col" className="py-2 pr-4 font-normal">
                    {d.method}
                  </th>
                  {METRICS.map((m) => (
                    <th key={m} scope="col" className="py-2 pr-4 text-right font-normal">
                      {d.metrics[m].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => (
                  <tr key={r.method} className="border-b border-line">
                    <th scope="row" className="py-2 pr-4 font-normal">
                      {r.label[locale]} <span className="text-faint">· {d.family[r.family]}</span>
                    </th>
                    {METRICS.map((m) => (
                      <td key={m} className={`py-2 pr-4 text-right font-mono tabular-nums ${m === metric ? "text-fg" : "text-muted"}`}>
                        {nf.format(r[m])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <LayoutGroup>
            <figure className="mt-6" aria-label={`${d.metrics[metric].name}: ${sorted.map((r) => `${r.label[locale]} ${nf.format(r[metric])}`).join(", ")}`}>
              <ol className="relative flex flex-col gap-2.5">
                {/* BM25 reference line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 bottom-0 z-10 border-l border-dashed border-fg/50 transition-[left] duration-500"
                  style={{ left: `calc(11rem + (100% - 11rem - 3.5rem) * ${bm25})` }}
                />
                {sorted.map((r) => (
                  <motion.li layout key={r.method} className="grid grid-cols-[11rem_1fr_3.5rem] items-center gap-3 text-[13px]">
                    <span className={`truncate ${r.method === "bm25" ? "text-fg" : "text-muted"}`}>{r.label[locale]}</span>
                    <span className="h-5 overflow-hidden rounded-[4px] bg-sunken">
                      <motion.span
                        className="block h-full rounded-[4px]"
                        style={{ background: familyColor[r.family] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${r[metric] * 100}%` }}
                      />
                    </span>
                    <span className="text-right font-mono tabular-nums">{nf.format(r[metric])}</span>
                  </motion.li>
                ))}
              </ol>
              <figcaption className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted">
                {(Object.keys(familyColor) as BenchmarkRow["family"][]).map((f) => (
                  <span key={f} className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[2px]" style={{ background: familyColor[f] }} aria-hidden />
                    {d.family[f]}
                  </span>
                ))}
                <span className="flex items-center gap-1.5">
                  <span className="h-3 border-l border-dashed border-fg/60" aria-hidden />
                  BM25
                </span>
              </figcaption>
            </figure>
          </LayoutGroup>
        )}

        <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
          {d.caveats.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[11px] text-faint">
          {d.date} {date} ·{" "}
          <a href={source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
            {d.source}
          </a>
        </p>
      </div>
    </MotionConfig>
  );
}
