"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { places, route, type Place } from "@/content/journey";
import { StatusMark } from "../ui/Status";

// Equirectangular projection cropped to the region that matters (lon −130…60, lat 15…60).
const W = 760;
const H = 300;
const LON0 = -130;
const LON1 = 60;
const LAT0 = 60;
const LAT1 = 15;
const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W;
const py = (lat: number) => ((LAT0 - lat) / (LAT0 - LAT1)) * H;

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
 * A graticule, not a coastline: an original, lightweight map that shows relative positions
 * and the order of the path without pretending to be a geographic atlas.
 */
export function JourneyMap({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).journeySection;
  const byId = new Map(places.map((p) => [p.id, p]));
  const [active, setActive] = useState<string>("lille");
  const current = byId.get(active)!;

  const segments = route.slice(1).map((id, i) => {
    const a = byId.get(route[i]!)!;
    const b = byId.get(id)!;
    return { a, b, dashed: b.status === "conditional" || b.status === "upcoming", key: `${a.id}-${b.id}` };
  });

  return (
    <div className="journey grid gap-8 lg:grid-cols-12" data-reveal>
      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-[1.5rem] border border-line bg-bg">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={d.mapLabel}>
            <defs>
              <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.8" fill="var(--line)" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#dots)" />
            {[-120, -90, -60, -30, 0, 30].map((lon) => (
              <g key={lon}>
                <line x1={px(lon)} x2={px(lon)} y1={0} y2={H} stroke="var(--line)" strokeWidth="0.8" />
                <text x={px(lon) + 4} y={H - 8} fontSize="9" fill="var(--fg-faint)" fontFamily="var(--font-mono)">
                  {Math.abs(lon)}°{lon < 0 ? "W" : lon > 0 ? "E" : ""}
                </text>
              </g>
            ))}
            {[20, 30, 40, 50].map((lat) => (
              <g key={lat}>
                <line x1={0} x2={W} y1={py(lat)} y2={py(lat)} stroke="var(--line)" strokeWidth="0.8" />
                <text x={4} y={py(lat) - 4} fontSize="9" fill="var(--fg-faint)" fontFamily="var(--font-mono)">
                  {lat}°N
                </text>
              </g>
            ))}
            {segments.map((s, i) => (
              <path
                key={s.key}
                d={arc(s.a, s.b)}
                fill="none"
                stroke={s.dashed ? "var(--fg-muted)" : "var(--accent)"}
                strokeWidth={1.4}
                strokeDasharray={s.dashed ? "3 5" : undefined}
                className={s.dashed ? "" : "journey-arc"}
                pathLength={s.dashed ? undefined : 1}
                style={{ ["--i" as string]: i }}
              />
            ))}
            {places.map((p) => {
              const on = p.id === active;
              const x = px(p.lon);
              const y = py(p.lat);
              const left = p.anchor === "left";
              return (
                <g key={p.id}>
                  {on && <circle cx={x} cy={y} r={11} fill="var(--accent-soft)" />}
                  {p.status === "upcoming" || p.status === "conditional" ? (
                    <circle cx={x} cy={y} r={4.5} fill="var(--bg)" stroke="var(--fg)" strokeWidth="1.5" strokeDasharray={p.status === "conditional" ? "2 2" : undefined} />
                  ) : (
                    <circle cx={x} cy={y} r={4.5} fill={on ? "var(--accent)" : "var(--fg)"} />
                  )}
                  <text
                    x={left ? x - 9 : x + 9}
                    y={y + 4}
                    textAnchor={left ? "end" : "start"}
                    fontSize="12"
                    fill={on ? "var(--fg)" : "var(--fg-muted)"}
                    fontFamily="var(--font-sans)"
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
        <div role="radiogroup" aria-labelledby="journey-select" className="flex flex-wrap gap-2">
          {places.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={p.id === active}
              onClick={() => setActive(p.id)}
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
        .js .journey .journey-arc { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.2s var(--ease-out); transition-delay: calc(var(--i) * 250ms + 200ms); }
        .js .journey[data-shown] .journey-arc { stroke-dashoffset: 0; }
        @media (prefers-reduced-motion: reduce) { .js .journey .journey-arc { stroke-dashoffset: 0; transition: none; } }
      `}</style>
    </div>
  );
}
