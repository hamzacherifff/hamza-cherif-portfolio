"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One observer for the whole page: elements marked `data-reveal` fade up once when they
 * enter the viewport. Content is visible without JavaScript (the `.js` class gates the CSS),
 * and reduced-motion users get no movement (see globals.css).
 * Also pauses decorative CSS loops (`.flow`, `.pulse-ring`) inside `[data-loop]` when off-screen
 * or when the tab is hidden.
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));

    const loops = document.querySelectorAll<HTMLElement>("[data-loop]");
    const visible = new Set<Element>();
    const sync = () => loops.forEach((el) => el.classList.toggle("paused", document.hidden || !visible.has(el)));
    const lo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      sync();
    });
    loops.forEach((el) => lo.observe(el));
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      lo.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [pathname]);
  return null;
}
