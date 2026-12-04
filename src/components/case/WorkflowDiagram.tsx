import type { Locale, L } from "@/i18n/config";

type Step = { label: L; tech?: string | L };
type Lane = { id: string; title: L; steps: Step[] };

/**
 * AXODYN tools, simplified to their documented inputs and outputs (CV, 2026-12-04).
 * No internal system names beyond those on the CV, no data, no screenshots.
 */
const lanes: Lane[] = [
  {
    id: "onboarding",
    title: { en: "New-hire documents", fr: "Documents d’embauche" },
    steps: [
      { label: { en: "Hire record", fr: "Fiche recrue" }, tech: "BoondManager CRM" },
      { label: { en: "CRM API", fr: "API du CRM" }, tech: "REST" },
      { label: { en: "Generation", fr: "Génération" }, tech: "Python" },
      { label: { en: "HR team", fr: "Équipe RH" }, tech: "15–20 min → s" },
    ],
  },
  {
    id: "kpi",
    title: { en: "KPI reporting", fr: "Reporting KPI" },
    steps: [
      { label: { en: "Commercial activity", fr: "Activité commerciale" }, tech: { en: "17 action types", fr: "17 types d’actions" } },
      { label: { en: "Collection", fr: "Collecte" }, tech: "REST APIs" },
      { label: { en: "KPI computation", fr: "Calcul des KPI" }, tech: "Python" },
      { label: { en: "Report", fr: "Reporting" }, tech: "Power Automate" },
      { label: { en: "Sales team", fr: "Équipe commerciale" }, tech: { en: "20 people · 5 agencies", fr: "20 collaborateurs · 5 agences" } },
    ],
  },
  {
    id: "prospecting",
    title: { en: "Prospecting", fr: "Prospection" },
    steps: [
      { label: { en: "Mailbox", fr: "Messagerie" }, tech: "Microsoft Graph · OAuth2" },
      { label: { en: "Reply detection", fr: "Détection des réponses" }, tech: "Python" },
      { label: { en: "Follow-ups", fr: "Relances" }, tech: "Streamlit" },
      { label: { en: "Sales team", fr: "Équipe commerciale" }, tech: { en: "user feedback ↺", fr: "retours utilisateurs ↺" } },
    ],
  },
];

export function WorkflowDiagram({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-4" data-loop>
      {lanes.map((lane, li) => (
        <div key={lane.id} className="rounded-[1.25rem] border border-line bg-raised p-4 sm:p-5" data-reveal style={{ ["--reveal-delay" as string]: li * 90 }}>
          <p className="eyebrow mb-4">
            {String(li + 1).padStart(2, "0")} · {lane.title[locale]}
          </p>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
            {lane.steps.map((s, i) => (
              <li key={i} className="flex flex-col md:flex-1 md:flex-row md:items-center">
                <div
                  className={`rounded-xl border px-3.5 py-3 md:min-w-0 md:flex-1 ${
                    i === lane.steps.length - 1 ? "border-accent bg-accent-soft" : "border-line bg-bg"
                  }`}
                >
                  <p className="text-[14px] leading-tight font-medium">{s.label[locale]}</p>
                  {s.tech && <p className="mt-1 font-mono text-[10.5px] text-muted">{typeof s.tech === "string" ? s.tech : s.tech[locale]}</p>}
                </div>
                {i < lane.steps.length - 1 && (
                  <svg className="mx-auto h-4 w-6 shrink-0 rotate-90 md:mx-0 md:w-8 md:rotate-0" viewBox="0 0 32 16" aria-hidden preserveAspectRatio="none">
                    <path d="M2 8H28" stroke="var(--accent)" strokeWidth="1.6" className="flow" fill="none" />
                    <path d="M24 4l5 4-5 4" stroke="var(--accent)" strokeWidth="1.6" fill="none" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
