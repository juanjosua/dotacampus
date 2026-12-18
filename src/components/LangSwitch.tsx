"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/i18n";

/** Circle flag that opens the same page in the other language (/ <-> /id). */
export function LangSwitch({ lang, label, short }: { lang: Lang; label: string; short: string }) {
  const path = usePathname() || "/";
  const target = lang === "id" ? path.replace(/^\/id(?=\/|$)/, "") || "/" : `/id${path}`;
  return (
    <a
      href={target}
      hrefLang={lang === "id" ? "en" : "id"}
      title={label}
      aria-label={label}
      className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] py-0.5 pl-0.5 pr-2.5 text-xs font-semibold text-muted transition hover:border-gold/40 hover:text-white"
    >
      <span className="size-6 overflow-hidden rounded-full ring-1 ring-white/15 transition group-hover:ring-gold/50">
        {lang === "id" ? <FlagUK /> : <FlagID />}
      </span>
      {short}
    </a>
  );
}

const FlagID = () => (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden>
    <rect width="24" height="12" fill="#ce1126" />
    <rect y="12" width="24" height="12" fill="#fff" />
  </svg>
);

const FlagUK = () => (
  <svg viewBox="0 0 60 60" className="size-full" aria-hidden>
    <rect width="60" height="60" fill="#012169" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#c8102e" strokeWidth="5" />
    <path d="M30 0V60M0 30H60" stroke="#fff" strokeWidth="18" />
    <path d="M30 0V60M0 30H60" stroke="#c8102e" strokeWidth="10" />
  </svg>
);
