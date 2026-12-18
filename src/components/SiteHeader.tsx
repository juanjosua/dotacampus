import Link from "next/link";
import Image from "next/image";
import { CURRENT_PATCH } from "@/config/patch";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 sm:gap-6">
        <Link href="/" aria-label="Dotacampus home" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="" width={34} height={34} priority />
          <span className="hidden font-display text-lg font-semibold tracking-tight sm:inline">Dotacampus</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm text-muted">
          <Link href="/roles/pos1/" className="rounded-full px-3 py-1.5 transition hover:bg-white/5 hover:text-white">Roles</Link>
          <Link href="/heroes/" className="rounded-full px-3 py-1.5 transition hover:bg-white/5 hover:text-white">Heroes</Link>
        </nav>
        <span
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted"
          title="Every guide is checked against this patch"
        >
          <span className="size-1.5 rounded-full bg-radiant shadow-[0_0_8px] shadow-radiant" />
          <span className="hidden sm:inline">Patch</span> <b className="font-semibold text-white">{CURRENT_PATCH}</b>
        </span>
      </div>
    </header>
  );
}
