import type { Metadata } from "next";
import { CURRENT_PATCH } from "@/config/patch";
import { MapExplorer } from "@/components/MapExplorer";
import { fill, ui, type Lang } from "@/i18n";

export const mapMetadata = (lang: Lang): Metadata => ({
  title: ui(lang).mapPageTitle,
  description: fill(ui(lang).mapMetaDesc, { patch: CURRENT_PATCH }),
});

export function MapView({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <span className="eyebrow">{fill(t.mapEyebrow, { patch: CURRENT_PATCH })}</span>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t.mapPageTitle}</h1>
      <p className="mt-3 max-w-2xl text-white/65">{t.mapIntro}</p>
      <div className="mt-8">
        <MapExplorer t={t} />
      </div>
      <p className="mt-3 text-xs text-muted">{fill(t.mapNote, { patch: CURRENT_PATCH })}</p>

      <section className="mt-16">
        <span className="eyebrow">{t.mapTimingsEyebrow}</span>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">{t.mapTimingsTitle}</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {t.mapTimings.map((x) => (
            <li key={x.at + x.what} className="card flex gap-4 p-4">
              <span className="w-20 shrink-0 font-display text-lg font-semibold text-gold tabular-nums">{x.at}</span>
              <div>
                <p className="font-medium">{x.what}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{x.where}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
