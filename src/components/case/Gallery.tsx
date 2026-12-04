"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import type { ProjectImage } from "@/content/projects";

/** Responsive screenshot grid with an accessible full-screen viewer (native <dialog>). */
export function Gallery({ images, locale }: { images: ProjectImage[]; locale: Locale }) {
  const d = getDictionary(locale).a11y;
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const img = images[i]!;

  const open = (k: number) => {
    setI(k);
    dialog.current?.showModal();
  };
  const step = useCallback((dir: number) => setI((k) => (k + dir + images.length) % images.length), [images.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.slice(1).map((im, k) => (
          <li key={im.src} data-reveal style={{ ["--reveal-delay" as string]: k * 80 }}>
            <figure>
              <button
                type="button"
                onClick={() => open(k + 1)}
                className="group relative block w-full overflow-hidden rounded-xl border border-line bg-sunken"
                aria-label={`${d.viewFullscreen}: ${im.alt[locale]}`}
              >
                <Image
                  src={im.src}
                  width={im.width}
                  height={im.height}
                  alt={im.alt[locale]}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-bg/80 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden />
                </span>
              </button>
              {im.caption && <figcaption className="mt-2 text-[12.5px] text-muted">{im.caption[locale]}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={img.alt[locale]}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92vh] w-[min(80rem,94vw)] bg-transparent p-0 backdrop:bg-black/85"
      >
        <div className="relative">
          <Image src={img.src} width={img.width} height={img.height} alt={img.alt[locale]} sizes="94vw" className="max-h-[80vh] w-full rounded-xl object-contain" />
          <div className="mt-3 flex items-center justify-between gap-4 text-sm text-white/80">
            <p>{img.caption?.[locale] ?? img.alt[locale]}</p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => step(-1)} aria-label={d.previousImage} className="grid size-10 place-items-center rounded-full hover:bg-white/10">
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <span className="font-mono text-xs tabular-nums">
                {i + 1}/{images.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label={d.nextImage} className="grid size-10 place-items-center rounded-full hover:bg-white/10">
                <ChevronRight className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={d.close} className="ml-2 grid size-10 place-items-center rounded-full hover:bg-white/10">
                <X className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
