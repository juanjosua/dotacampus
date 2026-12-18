import Link from "next/link";
import Image from "next/image";
import { roles, heroes, heroesForRole, getRole } from "@/lib/content";
import { TacticalBoard } from "@/components/TacticalBoard";
import { HeroCard } from "@/components/HeroCard";
import { CURRENT_PATCH } from "@/config/patch";

export default function Home() {
  const demo = getRole("pos2")!.scenarios[0];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow -left-40 top-10 h-80 w-80 bg-ember/25" />
        <div className="glow right-0 top-40 h-72 w-72 bg-gold/15" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-gold shadow-[0_0_8px] shadow-gold" /> Updated for patch {CURRENT_PATCH}
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              Stop copying builds.
              <br />
              <span className="text-gradient">Learn to read the game.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
              Dotacampus teaches the decisions behind Dota 2: what each role does in every phase, the timings that matter, and animated map
              scenarios that show <em>why</em> a play works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#roles"
                className="rounded-full bg-gradient-to-r from-gold via-flame to-ember px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-ember/20 transition hover:brightness-110"
              >
                Pick your role
              </Link>
              <Link href="/heroes/" className="rounded-full border border-line bg-white/[0.04] px-6 py-3 text-sm font-semibold transition hover:bg-white/[0.08]">
                Browse heroes
              </Link>
            </div>
            <dl className="mt-10 flex gap-10 text-sm">
              {[
                [roles.length, "role playbooks"],
                [heroes.length, "hero guides"],
                [roles.reduce((n, r) => n + r.scenarios.length, 0) + heroes.reduce((n, h) => n + h.scenarios.length, 0), "map scenarios"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold">{n}</dt>
                  <dd className="text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="card relative p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="eyebrow">Live scenario</span>
              <span className="text-xs text-muted">{demo.title}</span>
            </div>
            <TacticalBoard scenario={demo} compact autoplay />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["01", "Role playbook", "Start with your position: goals, do's and don'ts for laning, mid game and late game, plus the timings that matter."],
            ["02", "Hero overlay", "Each hero adds only what makes it different: power spikes, teamfight job, matchups and its own scenarios."],
            ["03", "Map scenarios", "Step through animated plays on a tactical map. Every scenario ends with one takeaway you can use next game."],
          ].map(([n, t, d]) => (
            <div key={n} className="card p-6">
              <span className="font-display text-sm text-gold">{n}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roles" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24">
        <span className="eyebrow">Choose a position</span>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Five roles. Five ways to win.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map((r) => (
            <Link
              key={r.id}
              href={`/roles/${r.id}/`}
              className="group card relative flex min-h-64 flex-col overflow-hidden p-5 transition hover:-translate-y-1 hover:border-gold/30"
            >
              <span className="absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-white/[0.04] transition group-hover:text-gold/10">
                {r.pos}
              </span>
              <span className="text-xs text-muted">Pos {r.pos}</span>
              <h3 className="mt-1 font-display text-xl font-semibold">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.tagline}</p>
              <div className="mt-auto flex -space-x-2 pt-6">
                {heroesForRole(r.id).map((h) => (
                  <span key={h.id} className="relative size-8 overflow-hidden rounded-full ring-2 ring-ink">
                    <Image src={`/heroes/${h.id}.png`} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Hero guides</span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Start with a friendly hero</h2>
          </div>
          <Link href="/heroes/" className="text-sm text-muted hover:text-white">
            All heroes →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {heroes.slice(0, 5).map((h) => (
            <HeroCard key={h.id} hero={h} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="card relative overflow-hidden p-8 sm:p-10">
          <div className="glow -right-20 -top-20 h-60 w-60 bg-crimson/30" />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <span className="eyebrow">Always know if a guide is fresh</span>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Every guide shows which patch it was written for.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                When Valve releases a patch, guides that depend on changed timings are flagged until they are reviewed. Ideas that rarely change are
                marked evergreen.
              </p>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><span className="rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 text-xs text-gold">Patch {CURRENT_PATCH}</span> Checked for the current patch</li>
              <li className="flex items-center gap-3"><span className="rounded-full border border-ember/40 bg-ember/10 px-2.5 py-0.5 text-xs text-ember">Review pending</span> Written for an older patch</li>
              <li className="flex items-center gap-3"><span className="rounded-full border border-stone/30 bg-stone/10 px-2.5 py-0.5 text-xs text-stone">Evergreen</span> Core idea, rarely changes</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
