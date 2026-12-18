import Link from "next/link";
import { href, ui, type Lang } from "@/i18n";

export function NotFoundView({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">{t.notFoundTitle}</h1>
      <p className="mt-2 text-muted">{t.notFoundText}</p>
      <Link href={href(lang, "/")} className="mt-8 inline-block rounded-full border border-line px-5 py-2.5 text-sm hover:bg-white/5">
        {t.notFoundBack}
      </Link>
    </div>
  );
}
