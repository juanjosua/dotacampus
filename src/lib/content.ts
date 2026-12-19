// Every guide is parsed with Zod at import, so a malformed guide fails `next build`.
import { Role, Hero, type HeroInput, type PatchMeta, type Step, type Token } from "@/schemas/guide.schema";
import { CURRENT_PATCH } from "@/config/patch";
import heroData from "@/data/heroes.json";
import { pt } from "@/lib/map";
import pos1 from "@/content/roles/pos1";
import pos2 from "@/content/roles/pos2";
import pos3 from "@/content/roles/pos3";
import pos4 from "@/content/roles/pos4";
import pos5 from "@/content/roles/pos5";
import heroGuides from "@/content/heroes";
import timelines from "@/content/timelines";

export const roles = [pos1, pos2, pos3, pos4, pos5].map((r) => Role.parse(r));
const TL = timelines as Record<string, HeroInput["timeline"]>;
export const heroes = heroGuides.map((h) => Hero.parse({ ...h, timeline: TL[h.id] }));

export type HeroInfo = { name: string; attr: string; attack: string; roles: string[] };
const info = heroData as Record<string, HeroInfo>;
export const heroInfo = (id: string): HeroInfo => {
  const h = info[id];
  if (!h) throw new Error(`Unknown hero id "${id}" (run npm run sync:heroes)`);
  return h;
};

export const getRole = (id: string) => roles.find((r) => r.id === id);
export const getHero = (id: string) => heroes.find((h) => h.id === id);
export const heroesForRole = (roleId: string) => heroes.filter((h) => h.role === roleId);

export type Status = "current" | "outdated" | "evergreen";
export const statusOf = (m: PatchMeta): Status => (m.evergreen ? "evergreen" : m.patch === CURRENT_PATCH ? "current" : "outdated");

// Self-check at build: every board place resolves, every referenced hero exists, ids unique.
for (const g of [...roles, ...heroes]) {
  const ids = new Set<string>();
  for (const s of g.scenarios) {
    if (ids.has(s.id)) throw new Error(`Duplicate scenario id ${s.id}`);
    ids.add(s.id);
    s.steps.forEach((st: Step) => {
      st.tokens.forEach((t: Token) => (pt(t.at), t.hero && heroInfo(t.hero)));
      st.arrows.forEach((a) => (pt(a.from), pt(a.to)));
      if (st.focus) pt(st.focus);
    });
  }
}
for (const h of heroes) [...h.strongAgainst, ...h.weakAgainst, ...h.synergies].forEach((n) => heroInfo(n.hero));
