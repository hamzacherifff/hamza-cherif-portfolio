import type { Locale, L } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { education, type Status } from "@/content/education";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { StatusMark } from "./ui/Status";
import { formatMonth } from "@/lib/site";

type Row = { id: string; start: string; title: string; sub: L; period: L; status: Status; kind: L };

/** Chronological timeline built from the content files; status is shape + label, never colour alone. */
export function Timeline({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const rows: Row[] = [
    ...education.map((e) => ({ id: e.id, start: e.start, title: e.school, sub: e.degree, period: e.period, status: e.status, kind: { en: "Education", fr: "Formation" } })),
    ...experiences.map((x) => ({ id: x.slug, start: x.start, title: x.company, sub: x.role, period: x.period, status: x.status, kind: { en: "Work", fr: "Expérience" } })),
    ...projects.map((p) => ({
      id: p.slug,
      start: p.start,
      title: p.title.en,
      sub: p.category,
      period: { en: formatMonth(p.start, "en"), fr: formatMonth(p.start, "fr") },
      status: "present" as Status,
      kind: { en: "Project", fr: "Projet" },
    })),
  ].sort((a, b) => a.start.localeCompare(b.start));

  const nowIndex = rows.findIndex((r) => r.status === "upcoming" || r.status === "conditional");

  return (
    <ol className="relative">
      <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
      {rows.map((r, i) => (
        <li key={r.id} className="relative grid gap-1 pb-9 pl-9 sm:grid-cols-[9rem_1fr] sm:gap-6" data-reveal style={{ ["--reveal-delay" as string]: i * 60 }}>
          {i === nowIndex && (
            <span className="absolute -top-5 left-6 font-mono text-[10.5px] tracking-wide text-accent uppercase" aria-hidden>
              ↑ {locale === "fr" ? "aujourd’hui" : "today"}
            </span>
          )}
          <span className="absolute top-1.5 left-0 grid size-[11px] place-items-center bg-bg">
            <StatusMark kind={r.status} />
          </span>
          <p className="font-mono text-xs text-muted">{r.period[locale]}</p>
          <div>
            <p className="font-mono text-[10.5px] tracking-wide text-faint uppercase">
              {r.kind[locale]} · {d.status[r.status]}
            </p>
            <h3 className="mt-0.5 text-lg font-medium tracking-tight">{r.title}</h3>
            <p className="text-[14px] text-muted">{r.sub[locale]}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
