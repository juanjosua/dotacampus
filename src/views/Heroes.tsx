import type { Metadata } from "next";
import { Suspense } from "react";
import { heroes, heroInfo, roles } from "@/lib/content";
import { HeroCard } from "@/components/HeroCard";
import { HeroFilter } from "@/components/HeroFilter";
import { loc, ui, type Lang } from "@/i18n";

export const heroesMetadata = (lang: Lang): Metadata => ({ title: ui(lang).heroesPageTitle, description: ui(lang).heroesMetaDesc });

export function HeroesView({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const items = heroes.map((h) => ({ role: h.role, name: heroInfo(h.id).name, node: <HeroCard hero={loc(lang, h)} lang={lang} /> }));
  const filters = loc(lang, roles).map((r) => ({ id: r.id, label: `${r.pos} · ${r.name}` }));
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <span className="eyebrow">{t.heroesEyebrow}</span>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t.heroesPageTitle}</h1>
      <p className="mt-3 max-w-2xl text-white/65">
        {t.heroesIntro}
      </p>
      <div className="mt-8">
        <Suspense>
          <HeroFilter items={items} roles={filters} allLabel={t.all} searchLabel={t.heroSearch} />
        </Suspense>
      </div>
    </div>
  );
}
