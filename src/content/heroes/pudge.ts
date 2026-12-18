import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "pudge",
  role: "pos4",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A roaming butcher who pulls enemies to his team. Meat Hook drags the first unit it hits, Rot damages and slows around you, Meat Shield blocks damage, and Dismember holds one hero while you eat them.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Meat Hook + Rot", why: "One hook into your lane usually means a kill." },
    { at: "Level 6", what: "Dismember", why: "Hook, Dismember, Rot: you kill supports alone." },
    { at: "~20 min", what: "Blink Dagger", why: "Blink next to a target, Dismember, and your team follows." },
  ],
  teamfight: {
    target: "A key hero standing behind their team: hook them out of position.",
    position: "In the fog to the side, where the hook has a clear path.",
    commit: "Hook first, then Dismember the same hero. Rot through the fight to slow everyone near you.",
  },
  strongAgainst: [
    { hero: "nevermore", why: "One hook and Dismember kill him before he can raze back." },
    { hero: "sniper", why: "He stands still at the back of fights, an easy hook." },
  ],
  weakAgainst: [
    { hero: "juggernaut", why: "Blade Fury makes him immune to Dismember." },
    { hero: "lion", why: "Hex and Mana Drain stop you before you can act." },
  ],
  synergies: [
    { hero: "bane", why: "Hook into Fiend's Grip holds a hero for seconds." },
    { hero: "mirana", why: "Two skillshots from two sides: the enemy cannot dodge both." },
  ],
  scenarios: [
    {
      id: "pudge-hook-from-fog",
      title: "Hook from the fog",
      situation: "4:00. The enemy support stands behind their creeps in your safe lane. Your carry is next to the wave.",
      takeaway: "Throw hooks from places the enemy cannot see, and only when your lane can follow up.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Hide behind the trees",
          text: "Walk into the trees beside the lane. The support watches your carry, not you.",
          tokens: [
            { id: "pu", kind: "ally", hero: "pudge", at: [76, 75] },
            { id: "c", kind: "ally", label: "1", at: [78, 80.5] },
            { id: "e5", kind: "enemy", label: "5", at: [80.5, 72] },
            { id: "w", kind: "enemyCreeps", at: [80.5, 77] },
          ],
        },
        {
          title: "Hook and Rot",
          text: "Hook the support through the gap between creeps. Rot as they land; your carry hits them.",
          tokens: [{ id: "e5", kind: "enemy", label: "5", at: [77, 75] }],
          arrows: [{ from: [76, 75], to: [80.5, 72] }],
          focus: [77, 75],
        },
      ],
    },
  ],
};

export default hero;
