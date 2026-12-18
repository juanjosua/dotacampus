import { CURRENT_PATCH, CURRENT_PATCH_DATE } from "@/config/patch";
import { fill, ui, type Lang } from "@/i18n";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-muted sm:flex-row sm:justify-between">
        <p>{fill(t.footerPatch, { patch: CURRENT_PATCH, date: CURRENT_PATCH_DATE })}</p>
        <p>{t.footerLegal}</p>
      </div>
    </footer>
  );
}
