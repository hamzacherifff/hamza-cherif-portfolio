import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

/** Deterministic pseudo-random generator so the server and the client draw the same paths. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Illustrative rough-looking paths (fractional-noise look by summing scales). Not model output. */
function paths(n: number, w: number, h: number) {
  const r = rng(7);
  const out: string[] = [];
  for (let k = 0; k < n; k++) {
    let y = h / 2;
    const pts: string[] = [`M0 ${y.toFixed(1)}`];
    for (let x = 4; x <= w; x += 4) {
      y += (r() - 0.5) * 9 + (r() - 0.5) * 3;
      y = Math.max(6, Math.min(h - 6, y));
      pts.push(`L${x} ${y.toFixed(1)}`);
    }
    out.push(pts.join(""));
  }
  return out;
}

/**
 * Conceptual research overview: simulate → learn → price → measure.
 * Explicitly labelled as an explanation of the idea, not results.
 */
export function ResearchDiagram({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const d = getDictionary(locale).researchPage;
  const label = getDictionary(locale).researchSection.diagramLabel;
  const mc = paths(9, 220, 120);
  return (
    <figure className="research-fig" data-reveal>
      <div className="overflow-hidden rounded-[1.5rem] border border-line bg-bg">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[11px] text-muted uppercase">
          <span>{d.diagramTitle}</span>
          <span className="rounded-full border border-dashed border-line-strong px-2 py-0.5 normal-case">{label}</span>
        </div>
        <svg viewBox="0 0 760 200" className="block w-full" role="img" aria-label={d.steps.map((s) => `${s.k}: ${s.v}`).join(". ")}>
          {/* 1. Monte Carlo paths */}
          <g transform="translate(20 40)">
            {mc.map((p, i) => (
              <path key={i} d={p} fill="none" stroke={i === 4 ? "var(--accent)" : "var(--fg-faint)"} strokeWidth={i === 4 ? 1.6 : 0.9} className="mc-path" style={{ ["--i" as string]: i }} pathLength={1} />
            ))}
          </g>
          {/* arrows */}
          <g stroke="var(--line-strong)" strokeWidth="1.2" fill="none" data-loop>
            <path d="M252 100H300" className="flow" />
            <path d="M462 100H510" className="flow" />
          </g>
          {/* 2. network */}
          <g transform="translate(320 40)">
            {[
              [0, [30, 60, 90]],
              [60, [15, 45, 75, 105]],
              [120, [60]],
            ].map(([x, ys], li, layers) =>
              (ys as number[]).map((y, j) => (
                <g key={`${li}-${j}`}>
                  {li < layers.length - 1 &&
                    (layers[li + 1]![1] as number[]).map((y2, k) => (
                      <line key={k} x1={x as number} y1={y} x2={layers[li + 1]![0] as number} y2={y2} stroke="var(--line-strong)" strokeWidth="0.8" />
                    ))}
                  <circle cx={x as number} cy={y} r="6" fill="var(--bg-raised)" stroke={li === 2 ? "var(--accent)" : "var(--fg-muted)"} strokeWidth="1.4" />
                </g>
              )),
            )}
          </g>
          {/* 3. implied-vol smile (generic shape) */}
          <g transform="translate(530 40)">
            <path d="M0 120H210M0 120V0" stroke="var(--line-strong)" strokeWidth="1" fill="none" />
            <path d="M10 22C60 85 110 98 150 92S200 60 205 40" fill="none" stroke="var(--accent)" strokeWidth="1.8" className="smile" pathLength={1} />
          </g>
          {!compact &&
            d.steps.slice(0, 3).map((s, i) => (
              <text key={s.k} x={[20, 320, 530][i]} y={190} fill="var(--fg-muted)" fontSize="12" fontFamily="var(--font-mono)">
                {String(i + 1).padStart(2, "0")} {s.k}
              </text>
            ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-faint">{d.diagramCaption}</figcaption>
      <style>{`
        .js .research-fig .mc-path, .js .research-fig .smile { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.6s var(--ease-out); transition-delay: calc(var(--i, 0) * 70ms); }
        .js .research-fig .smile { transition-delay: .9s; }
        .js .research-fig[data-shown] .mc-path, .js .research-fig[data-shown] .smile { stroke-dashoffset: 0; }
        @media (prefers-reduced-motion: reduce) { .js .research-fig .mc-path, .js .research-fig .smile { stroke-dashoffset: 0; transition: none; } }
      `}</style>
    </figure>
  );
}
