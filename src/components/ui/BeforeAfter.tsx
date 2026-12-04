"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

/**
 * Documented AXODYN impact: 15–20 min of manual work per hire → a few seconds.
 * Bars are drawn to scale against 20 minutes; "a few seconds" is shown as ≤ 1% with a visible minimum.
 * The "before" bar shows its 15–20 min range as a solid part plus a hatched part.
 */
export function BeforeAfter({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).experienceSection;
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-6" role="img" aria-label={`${d.before}: 15–20 min ${d.perHire}. ${d.after}: ${d.fewSeconds}.`}>
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs tracking-wide text-muted uppercase">{d.before}</span>
          <span className="text-2xl font-medium tracking-tight tabular-nums">
            15–20 <span className="text-base text-muted">min</span>
          </span>
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-sunken">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-fg/80 transition-[width] duration-[1400ms] ease-[var(--ease-out)]"
            style={{ width: on ? "75%" : "0%" }}
          />
          <div
            className="absolute inset-y-0 left-[75%] w-1/4 transition-opacity delay-1000 duration-700"
            style={{
              opacity: on ? 1 : 0,
              backgroundImage: "repeating-linear-gradient(135deg, var(--fg-faint) 0 2px, transparent 2px 6px)",
            }}
          />
        </div>
        <p className="mt-2 text-[13px] text-muted">
          {d.manual}, {d.perHire}
        </p>
      </div>
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs tracking-wide text-accent uppercase">{d.after}</span>
          <span className="text-2xl font-medium tracking-tight text-accent">{d.fewSeconds}</span>
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-sunken">
          <div
            className="absolute inset-y-0 left-0 min-w-1.5 rounded-full bg-accent transition-[width] delay-[1200ms] duration-500 ease-[var(--ease-out)]"
            style={{ width: on ? "0.8%" : "0%" }}
          />
        </div>
        <p className="mt-2 text-[13px] text-muted">
          {d.automated}, {d.perHire}
        </p>
      </div>
    </div>
  );
}
