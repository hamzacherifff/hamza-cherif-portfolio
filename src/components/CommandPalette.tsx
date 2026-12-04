"use client";
/* eslint-disable react-hooks/refs -- the command list holds callbacks that read the dialog ref; they only run in event handlers, never during render. */

import { useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Briefcase, FileDown, FlaskConical, Home, Languages, Mail, SunMoon, User, Layers } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { profile } from "@/content/profile";
import { href } from "@/lib/site";
import { normalize } from "@/lib/bm25";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./ui/BrandIcons";
import { applyTheme } from "./ui/ThemeToggle";
import { rememberLocale } from "./ui/LanguageSwitch";

type Cmd = { id: string; group: "navigate" | "actions" | "links"; label: string; icon: React.ElementType; run: () => void; keywords?: string };

export function CommandPalette({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  const close = useCallback(() => dialog.current?.close(), []);
  const go = useCallback(
    (path: string) => {
      close();
      router.push(href(locale, path));
    },
    [close, router, locale],
  );
  const open = useCallback((url: string) => {
    close();
    window.open(url, "_blank", "noopener,noreferrer");
  }, [close]);

  const commands = useMemo<Cmd[]>(
    () => [
      { id: "home", group: "navigate", label: d.palette.home, icon: Home, run: () => go("") },
      { id: "work", group: "navigate", label: d.nav.work, icon: Layers, run: () => go("/work") },
      { id: "ih", group: "navigate", label: d.palette.project, icon: ArrowRight, run: () => go("/work/internship-hunter-ai"), keywords: "internship hunter ai recommender" },
      { id: "exp", group: "navigate", label: d.nav.experience, icon: Briefcase, run: () => go("/experience") },
      { id: "axodyn", group: "navigate", label: d.palette.axodyn, icon: ArrowRight, run: () => go("/experience/axodyn"), keywords: "automation" },
      { id: "research", group: "navigate", label: d.nav.research, icon: FlaskConical, run: () => go("/research"), keywords: "rough volatility bergomi" },
      { id: "about", group: "navigate", label: d.nav.about, icon: User, run: () => go("/about") },
      { id: "contact", group: "navigate", label: d.nav.contact, icon: Mail, run: () => go("/contact") },
      {
        id: "cv",
        group: "actions",
        label: d.palette.cv,
        icon: FileDown,
        keywords: "cv resume pdf",
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = profile.cv[locale];
          a.download = "";
          a.click();
        },
      },
      {
        id: "lang",
        group: "actions",
        label: d.palette.lang,
        icon: Languages,
        keywords: "language langue english francais",
        run: () => {
          const target: Locale = locale === "en" ? "fr" : "en";
          rememberLocale(target);
          close();
          router.push(switchLocalePath(pathname, target));
        },
      },
      {
        id: "theme",
        group: "actions",
        label: d.palette.theme,
        icon: SunMoon,
        keywords: "dark light sombre clair",
        run: () => {
          close();
          applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
        },
      },
      { id: "email", group: "links", label: d.palette.email, icon: Mail, run: () => { close(); window.location.href = `mailto:${profile.email}`; } },
      { id: "github", group: "links", label: d.palette.github, icon: Github, run: () => open(profile.github) },
      { id: "linkedin", group: "links", label: d.palette.linkedin, icon: Linkedin, run: () => open(profile.linkedin) },
    ],
    [d, go, open, close, locale, pathname, router],
  );

  const filtered = useMemo(() => {
    const needle = normalize(q.trim());
    if (!needle) return commands;
    return commands.filter((c) => normalize(`${c.label} ${c.keywords ?? ""}`).includes(needle));
  }, [q, commands]);

  useEffect(() => {
    const show = () => {
      if (!dialog.current?.open) {
        setQ("");
        dialog.current?.showModal();
        requestAnimationFrame(() => input.current?.focus());
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", show);
    };
  }, [close]);

  const groups: Cmd["group"][] = ["navigate", "actions", "links"];
  let index = -1;

  return (
    <dialog
      ref={dialog}
      aria-label={d.a11y.commandPalette}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-raised p-0 text-fg shadow-[var(--shadow)] backdrop:bg-black/40 backdrop:backdrop-blur-[2px] open:animate-[enter-up_220ms_var(--ease-out)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span className="font-mono text-xs text-faint" aria-hidden>
          &gt;
        </span>
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          placeholder={d.palette.placeholder}
          aria-label={d.palette.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={filtered[active] ? `cmd-${filtered[active]!.id}` : undefined}
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-faint"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              filtered[active]?.run();
            }
          }}
        />
        <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint">ESC</kbd>
      </div>
      <ul id="palette-list" role="listbox" aria-label={d.palette.placeholder} className="max-h-[50vh] overflow-y-auto p-2">
        {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">{d.palette.empty}</li>}
        {groups.map((g) => {
          const items = filtered.filter((c) => c.group === g);
          if (!items.length) return null;
          return (
            <li key={g} role="presentation">
              <div className="px-3 pt-3 pb-1 font-mono text-[11px] tracking-wide text-faint uppercase">{d.palette.groups[g]}</div>
              <ul role="presentation">
                {items.map((c) => {
                  index++;
                  const i = filtered.indexOf(c);
                  const Icon = c.icon;
                  return (
                    <li
                      key={c.id}
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => c.run()}
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted aria-selected:bg-sunken aria-selected:text-fg"
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      {c.label}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <span hidden>{index}</span>
    </dialog>
  );
}
