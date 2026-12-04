"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { places, route, type Place } from "@/content/journey";
import { H, W, px, py } from "@/lib/journey-projection";
import { StatusMark } from "../ui/Status";

function arc(a: Place, b: Place) {
  const x1 = px(a.lon);
  const y1 = py(a.lat);
  const x2 = px(b.lon);
  const y2 = py(b.lat);
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.min(90, dist * 0.28);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/**
 * Every place and label is visible at once; nothing needs a click to be read. The coastline is a
 * static line-art file (public/images/journey-land.svg, Natural Earth, public domain) drawn through
 * a CSS mask so it takes the theme colour and stays out of the JavaScript bundle.
 * Motion is decorative only: arcs draw on scroll, the routes touching the selected place flow, the
 * selected place pulses. All of it stops with reduced motion and pauses off-screen ([data-loop]).
 */
export function JourneyMap({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).journeySection;
  const byId = new Map(places.map((p) => [p.id, p]));
  const [active, setActive] = useState<string>("lille");
  const [hover, setHover] = useState<string | null>(null);
  const focus = hover ?? active;
  const current = byId.get(active)!;

  const segments = route.slice(1).map((id, i) => {
    const a = byId.get(route[i]!)!;
    const b = byId.get(id)!;
    return { a, b, dashed: b.status === "conditional" || b.status === "upcoming", key: `${a.id}-${b.id}`, live: a.id === focus || b.id === focus };
  });

  return (
    <div className="journey grid gap-8 lg:grid-cols-12" data-reveal>
      <div className="lg:col-span-8">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-bg" data-loop>
          <div aria-hidden className="journey-land absolute inset-0" />
          <svg viewBox={`0 0 ${W} ${H}`} className="relative block w-full" role="img" aria-label={d.mapLabel} onMouseLeave={() => setHover(null)}>
            {[-120, -90, -60, -30, 0, 30].map((lon) => (
              <g key={lon}>
                <line x1={px(lon)} x2={px(lon)} y1={0} y2={H} stroke="var(--line)" strokeWidth="0.6" strokeDasharray="1 4" />
                <text x={px(lon) + 4} y={H - 8} fontSize="9" fill="var(--fg-faint)" fontFamily="var(--font-mono)">
                  {Math.abs(lon)}°{lon < 0 ? "W" : lon > 0 ? "E" : ""}
                </text>
              </g>
            ))}
            {[20, 40, 60].map((lat) => (
              <g key={lat}>
                <line x1={0} x2={W} y1={py(lat)} y2={py(lat)} stroke="var(--line)" strokeWidth="0.6" strokeDasharray="1 4" />
                <text x={4} y={py(lat) - 4} fontSize="9" fill="var(--fg-faint)" fontFamily="var(--font-mono)">
                  {lat}°N
                </text>
              </g>
            ))}
            {segments.map((s, i) => (
              <g key={s.key}>
                <path
                  d={arc(s.a, s.b)}
                  fill="none"
                  stroke={s.dashed ? "var(--fg-muted)" : "var(--accent)"}
                  strokeWidth={s.live ? 1.8 : 1.3}
                  strokeOpacity={s.live || s.dashed ? 1 : 0.75}
                  strokeLinecap="round"
                  strokeDasharray={s.dashed ? "3 5" : undefined}
                  className={s.dashed ? (s.live ? "journey-march" : "") : "journey-arc"}
                  pathLength={s.dashed ? undefined : 1}
                  style={{ ["--i" as string]: i, transition: "stroke-width 300ms var(--ease-out)" }}
                />
                {s.live && !s.dashed && (
                  // Travelling dots over a done route: shows direction without changing what is a fact.
                  <path d={arc(s.a, s.b)} fill="none" stroke="var(--bg)" strokeWidth={1.8} strokeLinecap="round" strokeDasharray="0.1 7.9" className="journey-march" />
                )}
              </g>
            ))}
            {places.map((p) => {
              const on = p.id === focus;
              const x = px(p.lon);
              const y = py(p.lat);
              const left = p.anchor === "left";
              const open = p.status === "upcoming" || p.status === "conditional";
              return (
                <g key={p.id} className="cursor-pointer" onMouseEnter={() => setHover(p.id)} onClick={() => setActive(p.id)}>
                  <circle cx={x} cy={y} r={14} fill="transparent" />
                  {on && (
                    <>
                      <circle cx={x} cy={y} r={12} fill="var(--accent-soft)" />
                      <circle cx={x} cy={y} r={4.5} fill="var(--accent)" className="pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                    </>
                  )}
                  {open ? (
                    <circle
                      cx={x}
                      cy={y}
                      r={4.5}
                      fill="var(--bg)"
                      stroke={on ? "var(--accent)" : "var(--fg)"}
                      strokeWidth="1.5"
                      strokeDasharray={p.status === "conditional" ? "2 2" : undefined}
                    />
                  ) : (
                    <circle cx={x} cy={y} r={4.5} fill={on ? "var(--accent)" : "var(--fg)"} />
                  )}
                  <text
                    x={left ? x - 9 : x + 9}
                    y={y + 4}
                    textAnchor={left ? "end" : "start"}
                    fontSize="12"
                    fontWeight={on ? 500 : 400}
                    fill={on ? "var(--fg)" : "var(--fg-muted)"}
                    fontFamily="var(--font-sans)"
                    paintOrder="stroke"
                    stroke="var(--bg)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  >
                    {p.name[locale]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted">
          {(["past", "present", "upcoming", "conditional"] as const).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <StatusMark kind={k} />
              {d.legend[k]}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-4">
        <p className="eyebrow mb-3" id="journey-select">
          {d.select}
        </p>
        <div role="radiogroup" aria-labelledby="journey-select" className="flex flex-wrap gap-2" onMouseLeave={() => setHover(null)}>
          {places.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={p.id === active}
              onClick={() => setActive(p.id)}
              onMouseEnter={() => setHover(p.id)}
              onKeyDown={(e) => {
                const i = places.findIndex((x) => x.id === active);
                if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                  e.preventDefault();
                  const n = places[(i + 1) % places.length]!;
                  setActive(n.id);
                  (e.currentTarget.parentElement?.children[(i + 1) % places.length] as HTMLElement)?.focus();
                }
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const j = (i - 1 + places.length) % places.length;
                  setActive(places[j]!.id);
                  (e.currentTarget.parentElement?.children[j] as HTMLElement)?.focus();
                }
              }}
              tabIndex={p.id === active ? 0 : -1}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                p.id === active ? "border-accent bg-accent-soft text-fg" : "border-line text-muted hover:text-fg"
              }`}
            >
              <StatusMark kind={p.status} />
              {p.name[locale]}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-line bg-raised p-5" aria-live="polite">
          <p className="font-mono text-xs text-muted">{current.when[locale]}</p>
          <p className="mt-1 text-xl font-medium tracking-tight">{current.name[locale]}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{current.what[locale]}</p>
        </div>
      </div>
      <style>{`
        .journey-land { background: var(--line-strong); opacity: .75; -webkit-mask: url(/images/journey-land.svg) 0 0 / 100% 100% no-repeat; mask: url(/images/journey-land.svg) 0 0 / 100% 100% no-repeat; }
        :root[data-theme="dark"] .journey-land { opacity: 1; }
        .js .journey .journey-arc { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.2s var(--ease-out); transition-delay: calc(var(--i) * 250ms + 200ms); }
        .js .journey[data-shown] .journey-arc { stroke-dashoffset: 0; }
        .journey-march { animation: journey-march 1.6s linear infinite; }
        .paused .journey-march { animation-play-state: paused; }
        @keyframes journey-march { to { stroke-dashoffset: -16; } }
        @media (prefers-reduced-motion: reduce) {
          .js .journey .journey-arc { stroke-dashoffset: 0; transition: none; }
          .journey-march { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
