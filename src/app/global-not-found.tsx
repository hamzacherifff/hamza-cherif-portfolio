import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import en from "@/i18n/en";
import fr from "@/i18n/fr";
import Link from "next/link";
import { Monogram } from "@/components/ui/Monogram";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-code", display: "swap", weight: ["400"] });

export const metadata: Metadata = { title: "404 · Hamza Cherif", robots: { index: false } };

const boot = `(function(){var r=document.documentElement;try{var t=localStorage.getItem('theme');r.dataset.theme=(t==='light'||t==='dark')?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}})()`;

/** Unmatched URLs (outside any locale). The locale is unknown here, so both languages are shown. */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <main id="main" className="wrap flex min-h-[90vh] flex-col items-start justify-center">
          <Monogram className="h-10 w-auto text-faint" />
          <p className="mt-8 font-mono text-xs text-muted">404 · BM25 0.00</p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-tight font-medium tracking-[-0.04em]">{en.notFound.title}</h1>
          <p className="mt-3 text-muted">{en.notFound.body}</p>
          <p lang="fr" className="mt-6 text-muted">
            {fr.notFound.title} {fr.notFound.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/en" className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg">
              {en.notFound.home}
            </Link>
            <Link href="/fr" lang="fr" className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium">
              {fr.notFound.home}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
