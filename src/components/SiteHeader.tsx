import Link from "next/link";
import Image from "next/image";
import { CURRENT_PATCH } from "@/config/patch";
import { href, ui, type Lang } from "@/i18n";
import { LangSwitch } from "./LangSwitch";

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-6 sm:px-5">
        <Link href={href(lang, "/")} aria-label={t.home} className="flex shrink-0 items-center gap-2.5">
          <Image src="/logo.png" alt="" width={34} height={34} priority />
          <span className="hidden font-display text-lg font-semibold tracking-tight sm:inline">Dotacampus</span>
        </Link>
        <nav className="flex min-w-0 items-center overflow-x-auto text-sm text-muted [scrollbar-width:none] sm:gap-1">
          <Link href={href(lang, "/roles/pos1/")} className="shrink-0 rounded-full px-2 py-1.5 transition sm:px-3 hover:bg-white/5 hover:text-white">
            {t.navRoles}
          </Link>
          <Link href={href(lang, "/heroes/")} className="shrink-0 rounded-full px-2 py-1.5 transition sm:px-3 hover:bg-white/5 hover:text-white">
            {t.navHeroes}
          </Link>
          <Link href={href(lang, "/map/")} className="shrink-0 rounded-full px-2 py-1.5 transition sm:px-3 hover:bg-white/5 hover:text-white">
            {t.navMap}
          </Link>
          {/* the replay viewer is a separate app in public/replay, so a plain link, not next/link */}
          <a href="/replay/" className="shrink-0 rounded-full px-2 py-1.5 transition sm:px-3 hover:bg-white/5 hover:text-white">
            {t.navReplay}
          </a>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <span
            className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted sm:inline-flex"
            title={t.patchTip}
          >
            <span className="size-1.5 rounded-full bg-gold shadow-[0_0_8px] shadow-gold" />
            <span className="hidden sm:inline">{t.patch}</span> <b className="font-semibold text-white">{CURRENT_PATCH}</b>
          </span>
          <LangSwitch lang={lang} label={t.switchTo} short={t.switchShort} />
        </div>
      </div>
    </header>
  );
}
