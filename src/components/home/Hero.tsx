import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { availability, profile } from "@/content/profile";
import { href } from "@/lib/site";
import portrait from "../../../public/images/portrait.jpg";
import headshot from "../../../public/images/headshot.jpg";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "../ui/BrandIcons";
import { Parallax } from "../ui/Parallax";

export function Hero({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="wrap grid gap-10 pt-10 pb-14 md:grid-cols-12 md:gap-8 md:pt-16 lg:pb-20">
        <div className="flex flex-col md:col-span-7 lg:col-span-7">
          <div className="enter flex items-center gap-3" style={{ ["--d" as string]: 60 }}>
            <Image src={headshot} alt="" width={40} height={40} className="size-10 rounded-full object-cover md:hidden" priority />
            <p className="eyebrow">{d.hero.meta}</p>
          </div>

          {availability.open && (
            <p
              className="enter mt-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-raised px-3.5 py-1.5 text-[13px] text-fg"
              style={{ ["--d" as string]: 140 }}
            >
              <span className="relative size-2 rounded-full bg-accent" data-loop aria-hidden>
                <span className="pulse-ring absolute inset-0 rounded-full bg-accent" />
              </span>
              {availability.short[locale]}
            </p>
          )}

          <h1 id="hero-title" className="mt-7 text-[clamp(2.6rem,6.6vw,5.6rem)] leading-[0.95] font-medium tracking-[-0.045em]">
            <span className="sr-only">Hamza Cherif. </span>
            <span className="enter-rise block" style={{ ["--d" as string]: 220 }}>
              {d.hero.titleA}
            </span>
            <span className="enter-rise display block text-[1.02em] text-accent italic" style={{ ["--d" as string]: 320 }}>
              {d.hero.titleB}
            </span>
          </h1>

          <p className="enter-rise mt-7 max-w-[36rem] text-[17px] leading-relaxed text-muted" style={{ ["--d" as string]: 440 }}>
            {d.hero.lead}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 540 }}>
            <Link
              href={href(locale, "/work/internship-hunter-ai")}
              transitionTypes={["nav-forward"]}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-transform active:scale-[0.97]"
            >
              {d.hero.ctaWork}
              <ArrowRight className="size-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1" aria-hidden />
            </Link>
            <a
              href={profile.cv[locale]}
              download
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[15px] transition-colors hover:border-fg"
            >
              <FileDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              {d.hero.ctaCv}
            </a>
            <div className="flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub (${d.a11y.external})`}
                className="grid size-12 place-items-center rounded-full text-muted transition-all hover:bg-raised hover:text-fg [&:hover_svg]:-rotate-6"
              >
                <Github className="size-5 transition-transform duration-300" aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn (${d.a11y.external})`}
                className="grid size-12 place-items-center rounded-full text-muted transition-all hover:bg-raised hover:text-fg [&:hover_svg]:scale-110"
              >
                <Linkedin className="size-5 transition-transform duration-300" aria-hidden />
              </a>
            </div>
          </div>

          <a
            href="#search"
            className="enter group mt-auto hidden w-fit items-center gap-2 pt-12 font-mono text-xs text-muted hover:text-fg md:inline-flex"
            style={{ ["--d" as string]: 700 }}
          >
            <ArrowDown className="size-3.5 transition-transform duration-500 group-hover:translate-y-1" aria-hidden />
            {d.hero.scroll}
          </a>
        </div>

        <div className="relative hidden md:col-span-5 md:block lg:col-span-5">
          <figure className="mask-enter relative ml-auto aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-[1.75rem] bg-[#c9c9c8]" style={{ ["--d" as string]: 200 }}>
            <Parallax amount={28} className="absolute inset-[-6%]">
              <Image
                src={portrait}
                alt={d.hero.portraitAlt}
                priority
                fetchPriority="high"
                quality={85}
                sizes="(min-width: 1280px) 480px, (min-width: 768px) 40vw, 100vw"
                className="size-full object-cover object-[50%_22%]"
                placeholder="blur"
              />
            </Parallax>
            <div className="pointer-events-none absolute inset-0 bg-[var(--portrait-tint)] transition-colors duration-500" aria-hidden />
            <figcaption className="absolute inset-x-0 top-0 flex items-start justify-between px-11 pt-[1.15rem] font-mono text-[10.5px] tracking-wide text-[#1b1b19]/75 uppercase">
              <span>Hamza Cherif</span>
              <span>{profile.location[locale]}</span>
            </figcaption>
            {/* corner marks: a framing device, not decoration for its own sake */}
            <span aria-hidden className="pointer-events-none absolute top-4 left-4 size-4 border-t-[1.5px] border-l-[1.5px] border-[#1b1b19]/50" />
            <span aria-hidden className="pointer-events-none absolute top-4 right-4 size-4 border-t-[1.5px] border-r-[1.5px] border-[#1b1b19]/50" />
          </figure>
        </div>
      </div>
    </section>
  );
}
