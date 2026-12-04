"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

type Theme = "light" | "dark";

function current(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Theme is external state (the <html> attribute set by the boot script); follow it and the OS setting. */
function subscribe(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  const onSystem = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    if (!saved) {
      document.documentElement.dataset.theme = mq.matches ? "light" : "dark";
      onChange();
    }
  };
  mq.addEventListener("change", onSystem);
  return () => {
    window.removeEventListener("themechange", onChange);
    mq.removeEventListener("change", onSystem);
  };
}

/** Applies a theme with a circular reveal from (x, y) when the browser supports view transitions. */
export function applyTheme(next: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const set = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!doc.startViewTransition || reduce) return set();
  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 30;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty("--tx", `${x}px`);
  root.style.setProperty("--ty", `${y}px`);
  root.style.setProperty("--tr", `${r}px`);
  root.classList.add("theme-reveal");
  const vt = doc.startViewTransition(set) as { finished?: Promise<void> };
  vt.finished?.finally(() => root.classList.remove("theme-reveal"));
}

export function ThemeToggle({ locale }: { locale: Locale }) {
  const d = getDictionary(locale).a11y;
  const theme = useSyncExternalStore(subscribe, current, () => null);

  const isDark = theme !== "light";
  const label = `${d.theme}: ${isDark ? d.themeDark : d.themeLight}`;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        applyTheme(isDark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="group relative grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg"
    >
      <Sun
        className={`absolute size-[18px] transition-all duration-500 ease-[var(--ease-out)] ${isDark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
        aria-hidden
      />
      <Moon
        className={`absolute size-[17px] transition-all duration-500 ease-[var(--ease-out)] ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
        aria-hidden
      />
    </button>
  );
}
