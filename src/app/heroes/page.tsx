import type { Metadata } from "next";
import { Suspense } from "react";
import { heroes, roles } from "@/lib/content";
import { HeroCard } from "@/components/HeroCard";
import { HeroFilter } from "@/components/HeroFilter";

export const metadata: Metadata = { title: "Heroes", description: "Hero guides built on top of each role playbook." };

export default function HeroesPage() {
  const items = heroes.map((h) => ({ role: h.role, node: <HeroCard hero={h} /> }));
  const filters = roles.map((r) => ({ id: r.id, label: `${r.pos} · ${r.name}` }));
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <span className="eyebrow">Hero guides</span>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Heroes</h1>
      <p className="mt-3 max-w-2xl text-white/65">
        Each hero guide builds on its role playbook and only adds what is unique: power spikes, teamfight job, matchups and hero-specific
        scenarios.
      </p>
      <div className="mt-8">
        <Suspense>
          <HeroFilter items={items} roles={filters} />
        </Suspense>
      </div>
    </div>
  );
}
