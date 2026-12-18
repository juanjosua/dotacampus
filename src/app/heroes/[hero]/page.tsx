import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { heroes, getHero, getRole, heroInfo } from "@/lib/content";
import { PatchBadge } from "@/components/PatchBadge";
import { PowerCurve } from "@/components/PowerCurve";
import { ScenarioExplorer } from "@/components/ScenarioExplorer";
import { HeroChip } from "@/components/HeroChip";

export const dynamicParams = false;
export const generateStaticParams = () => heroes.map((h) => ({ hero: h.id }));

type Props = { params: Promise<{ hero: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = getHero((await params).hero);
  return h ? { title: `${heroInfo(h.id).name} guide`, description: h.identity } : {};
}

const ATTR: Record<string, string> = { str: "Strength", agi: "Agility", int: "Intelligence", all: "Universal" };

export default async function HeroPage({ params }: Props) {
  const hero = getHero((await params).hero);
  if (!hero) notFound();
  const info = heroInfo(hero.id);
  const role = getRole(hero.role)!;
  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <Image src={`/heroes/${hero.id}.png`} alt="" fill priority sizes="100vw" className="object-cover object-top opacity-25 blur-2xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[minmax(0,420px)_1fr] md:items-center">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
            <Image src={`/heroes/${hero.id}.png`} alt={info.name} fill priority sizes="420px" className="object-cover" />
          </div>
          <div>
            <Link href={`/roles/${role.id}/`} className="text-sm text-muted hover:text-white">
              ← Pos {role.pos} · {role.name} playbook
            </Link>
            <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">{info.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
              <PatchBadge meta={hero.meta} showDate />
              <span className="rounded-full border border-line px-2.5 py-0.5">{ATTR[info.attr] ?? info.attr}</span>
              <span className="rounded-full border border-line px-2.5 py-0.5">{info.attack}</span>
              <span className="rounded-full border border-line px-2.5 py-0.5">{hero.difficulty} to learn</span>
            </div>
            <p className="mt-5 max-w-xl leading-relaxed text-white/75">{hero.identity}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <div className="mt-10 rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/[0.07] to-crimson/[0.06] px-5 py-4 text-sm text-white/80">
          This guide builds on the{" "}
          <Link href={`/roles/${role.id}/`} className="font-semibold text-gold underline-offset-4 hover:underline">
            Pos {role.pos} {role.name} playbook
          </Link>
          . Learn the role first; everything below is what {info.name} does differently.
        </div>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <div className="card p-6">
            <span className="eyebrow">Strength over time</span>
            <div className="mt-4">
              <PowerCurve curve={hero.curve} />
            </div>
          </div>
          <div className="card p-6">
            <span className="eyebrow">Power spikes</span>
            <ol className="mt-4 space-y-4">
              {hero.spikes.map((s) => (
                <li key={s.at + s.what} className="grid grid-cols-[7.5rem_1fr] gap-4">
                  <span className="font-display text-sm font-semibold text-gold">{s.at}</span>
                  <span>
                    <span className="font-medium">{s.what}</span>
                    <span className="mt-0.5 block text-sm text-muted">{s.why}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-16">
          <span className="eyebrow">Teamfight job</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">Your job when the fight starts</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                ["Who to target", hero.teamfight.target],
                ["Where to stand", hero.teamfight.position],
                ["When to commit", hero.teamfight.commit],
              ] as const
            ).map(([t, d], n) => (
              <div key={t} className="card p-6">
                <span className="font-display text-sm text-gold">0{n + 1}</span>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <span className="eyebrow">Matchups</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">Who you like to see, and who you don&apos;t</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                ["Strong against", hero.strongAgainst, "text-gold"],
                ["Weak against", hero.weakAgainst, "text-ember"],
                ["Works well with", hero.synergies, "text-flame"],
              ] as const
            ).map(([t, list, tone]) => (
              <div key={t} className="card p-6">
                <h3 className={`text-sm font-semibold ${tone}`}>{t}</h3>
                <ul className="mt-4 space-y-4">
                  {list.map((n) => (
                    <li key={n.hero}>
                      <HeroChip id={n.hero} />
                      <p className="mt-1.5 text-sm text-white/70">{n.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <span className="eyebrow">Hero scenarios</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-semibold">Plays only {info.name} makes</h2>
          <ScenarioExplorer scenarios={hero.scenarios} badges={hero.scenarios.map((s) => <PatchBadge key={s.id} meta={s.meta} />)} />
        </section>
      </div>
    </div>
  );
}
