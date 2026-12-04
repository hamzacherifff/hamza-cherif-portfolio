"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Command, FileDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { profile } from "@/content/profile";
import { href } from "@/lib/site";
import { Monogram } from "./ui/Monogram";
import { ThemeToggle } from "./ui/ThemeToggle";
import { LanguageSwitch } from "./ui/LanguageSwitch";

export function Header({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const items = [
    { path: "/work", label: d.nav.work },
    { path: "/experience", label: d.nav.experience },
    { path: "/research", label: d.nav.research },
    { path: "/about", label: d.nav.about },
    { path: "/contact", label: d.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigation (state adjusted during render, not in an effect)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const f = [...menuRef.current.querySelectorAll<HTMLElement>("a,button")];
        if (!f.length) return;
        const a = f[0]!;
        const z = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (p: string) => pathname.startsWith(href(locale, p));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href={href(locale)} aria-label={d.a11y.home} className="group -ml-1 flex items-center gap-2.5 rounded-md p-1">
          <Monogram className="h-7 w-auto text-fg" animated />
          <span className="hidden text-[15px] font-medium tracking-tight sm:inline">Hamza Cherif</span>
        </Link>

        <nav aria-label={d.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((it) => {
              const active = isActive(it.path);
              return (
                <li key={it.path}>
                  <Link
                    href={href(locale, it.path)}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-3 py-2 text-sm transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
                  >
                    {it.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out)] ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label={d.a11y.commandPalette}
            className="hidden h-9 items-center gap-1.5 rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-fg lg:flex"
          >
            <Command className="size-3.5" aria-hidden />K
          </button>
          <LanguageSwitch locale={locale} className="hidden sm:flex" />
          <ThemeToggle locale={locale} />
          <a
            href={profile.cv[locale]}
            download
            className="group ml-1 hidden h-9 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-transform active:scale-[0.97] md:flex"
          >
            <FileDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
            {d.nav.cv}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="relative grid size-10 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? d.a11y.closeMenu : d.a11y.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className={`absolute h-px w-5 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span aria-hidden className={`absolute h-px w-5 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={d.a11y.mainNav}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg md:hidden"
      >
        <nav className="wrap flex h-full flex-col pt-6 pb-10">
          <ul className="flex flex-col">
            {[{ path: "", label: d.palette.home }, ...items].map((it, i) => (
              <li key={it.path} className="enter border-b border-line" style={{ ["--d" as string]: 40 * i }}>
                <Link
                  href={href(locale, it.path)}
                  aria-current={(it.path ? isActive(it.path) : pathname === href(locale)) ? "page" : undefined}
                  className="flex items-baseline justify-between py-4 text-3xl tracking-tight aria-[current=page]:text-accent"
                >
                  {it.label}
                  <span className="font-mono text-xs text-faint">0{i}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between pt-8">
            <LanguageSwitch locale={locale} />
            <a href={profile.cv[locale]} download className="flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg">
              <FileDown className="size-4" aria-hidden />
              {d.nav.cv}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
