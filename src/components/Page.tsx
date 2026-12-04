import { ViewTransition } from "react";

/**
 * Wraps each page so route changes cross-fade with a short rise (see MOTION_SYSTEM.md).
 * Must live in page.tsx, not in a layout: layouts persist, so enter/exit would never fire.
 */
export function Page({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <main id="main" tabIndex={-1} className={`pt-16 outline-none ${className}`}>
        {children}
      </main>
    </ViewTransition>
  );
}

export function SectionHead({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
      <div className="md:col-span-7">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 id={id} className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance">
          {title}
        </h2>
      </div>
      {intro && <p className="max-w-xl text-[15px] leading-relaxed text-muted md:col-span-5">{intro}</p>}
    </div>
  );
}
