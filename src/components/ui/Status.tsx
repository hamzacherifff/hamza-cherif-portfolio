import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export type StatusKind = "past" | "present" | "upcoming" | "conditional" | "pending" | "live" | "ongoing";

/** Status = shape + text, never colour alone. */
export function StatusMark({ kind, className = "" }: { kind: StatusKind; className?: string }) {
  const base = "relative inline-block size-2.5 shrink-0 rounded-full";
  if (kind === "present" || kind === "live" || kind === "ongoing")
    return (
      <span className={`${base} bg-accent ${className}`} aria-hidden data-loop>
        <span className="pulse-ring absolute inset-0 rounded-full bg-accent" />
      </span>
    );
  if (kind === "upcoming") return <span className={`${base} border-2 border-fg ${className}`} aria-hidden />;
  if (kind === "conditional" || kind === "pending") return <span className={`${base} border-2 border-dashed border-muted ${className}`} aria-hidden />;
  return <span className={`${base} bg-fg ${className}`} aria-hidden />;
}

export function StatusBadge({ kind, locale, className = "" }: { kind: StatusKind; locale: Locale; className?: string }) {
  const d = getDictionary(locale).status;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted uppercase ${className}`}>
      <StatusMark kind={kind} />
      {d[kind]}
    </span>
  );
}
