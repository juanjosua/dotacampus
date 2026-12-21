import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { roles, getRole, heroesForRole } from "@/lib/content";
import { fill, href, loc, ui, type Lang } from "@/i18n";
import { PatchBadge } from "@/components/PatchBadge";
import { PhaseTabs } from "@/components/PhaseTabs";
import { ScenarioExplorer } from "@/components/ScenarioExplorer";
import { HeroCard } from "@/components/HeroCard";

export const roleParams = () => roles.map((r) => ({ role: r.id }));

export function roleMetadata(lang: Lang, id: string): Metadata {
  const r = getRole(id);
  return r ? { title: fill(ui(lang).roleMetaTitle, { pos: r.pos, name: r.name }), description: loc(lang, r.summary, "summary") } : {};
}

export function RoleView({ lang, id }: { lang: Lang; id: string }) {
  const t = ui(lang);
  const found = getRole(id);
  if (!found) notFound();
  const role = loc(lang, found);
  const heroes = heroesForRole(role.id);
  return (
    <div className="relative overflow-x-clip">
      <div className="glow -top-20 left-1/3 h-72 w-96 bg-ember/15" />
      <div className="relative mx-auto max-w-6xl px-5 pt-10">
        <nav className="flex flex-wrap gap-2">
          {roles.map((r) => (
            <Link
              key={r.id}
              href={href(lang, `/roles/${r.id}/`)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                r.id === role.id ? "border-gold/40 bg-gold/10 text-white" : "border-line text-muted hover:text-white"
              }`}
            >
              <span className="mr-1 text-xs opacity-60">{r.pos}</span> {r.name}
            </Link>
          ))}
        </nav>

        <header className="mt-12 grid gap-8 md:grid-cols-[auto_1fr] md:items-end">
          <span className="font-display text-[8rem] font-bold leading-[0.8] text-gradient sm:text-[10rem]">{role.pos}</span>
          <div className="pb-2">
            <PatchBadge meta={role.meta} lang={lang} showDate />
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{role.name}</h1>
            <p className="mt-2 text-lg text-white/70">{role.tagline}</p>
          </div>
        </header>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-white/70">{role.summary}</p>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {role.mindset.map((m) => (
            <blockquote key={m} className="rounded-2xl border-l-2 border-gold/60 bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-white/80">
              {m}
            </blockquote>
          ))}
        </div>

        <section className="mt-20">
          <span className="eyebrow">{t.phasesEyebrow}</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">{t.phasesTitle}</h2>
          <PhaseTabs phases={role.phases} t={t} />
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">{t.timingsEyebrow}</span>
            <h2 className="mt-2 font-display text-3xl font-semibold">{t.timingsTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {fill(t.timingsText, { role: role.name })}
            </p>
          </div>
          <ol className="relative space-y-1 border-l border-line pl-6">
            {role.timings.map((t) => (
              <li key={t.at + t.what} className="relative rounded-2xl p-3 transition hover:bg-white/[0.02]">
                <span className="absolute -left-[31px] top-4 size-2.5 rounded-full border-2 border-ink bg-gold" />
                <span className="font-display text-sm font-semibold text-gold">{t.at}</span>
                <p className="mt-0.5 font-medium">{t.what}</p>
                <p className="mt-0.5 text-sm text-muted">{t.why}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20">
          <span className="eyebrow">{t.scenariosEyebrow}</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">{fill(t.scenariosTitle, { role: role.name })}</h2>
          <ScenarioExplorer scenarios={role.scenarios} t={t} badges={role.scenarios.map((s) => <PatchBadge key={s.id} meta={s.meta} lang={lang} />)} />
        </section>

        <section className="mt-20">
          <span className="eyebrow">{t.roleHeroesEyebrow}</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">{t.roleHeroesTitle}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {heroes.map((h) => (
              <HeroCard key={h.id} hero={loc(lang, h)} lang={lang} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
