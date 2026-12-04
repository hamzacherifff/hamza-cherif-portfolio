/**
 * The HC mark. An open ring (C) holds an H whose crossbar leaves through the opening and
 * ends on a point: an input, a process, and an output you can see. Geometry documented in
 * DESIGN_SYSTEM.md. Uses currentColor plus the accent for the output point.
 */
export function Monogram({ className = "", animated = false, title }: { className?: string; animated?: boolean; title?: string }) {
  return (
    <svg
      viewBox="0 0 34 32"
      className={`${className} ${animated ? "group/mark" : ""}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <path d="M25.58 7.97A12.5 12.5 0 1 0 25.58 24.03" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M11.5 10.5v11M19 10.5v11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M11.5 16H29"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className={animated ? "origin-left transition-transform duration-500 ease-[var(--ease-out)] group-hover/mark:scale-x-[1.06]" : ""}
      />
      <circle
        cx="31.2"
        cy="16"
        r="2"
        fill="var(--accent)"
        className={animated ? "transition-transform duration-500 ease-[var(--ease-out)] group-hover/mark:translate-x-[1.2px]" : ""}
      />
    </svg>
  );
}
