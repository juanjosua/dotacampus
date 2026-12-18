import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "dragon_knight",
  role: "pos2",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A tanky mid with a stun and a powerful dragon form. Hard to kill in lane, great at pushing towers once Elder Dragon Form is up.",
  curve: { early: 3, mid: 4, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Dragon Tail + Breathe Fire", why: "Stun and damage to win trades." },
    { at: "Level 6", what: "Elder Dragon Form", why: "Ranged splash attacks: push waves and towers fast." },
    { at: "Mid game", what: "Blink Dagger or Black King Bar", why: "Reach targets for stuns and fight safely." },
  ],
  teamfight: {
    target: "Enemies within reach of Dragon Tail.",
    position: "Front, absorbing damage.",
    commit: "Stun the key target, then fight in the middle of their team.",
  },
  strongAgainst: [{ hero: "juggernaut", why: "Armor and regen beat physical damage early." }],
  weakAgainst: [{ hero: "lina", why: "Magic burst ignores armor." }],
  synergies: [{ hero: "tusk", why: "Snowball brings you into Dragon Tail range." }],
  scenarios: [
    {
      id: "dk-push-towers",
      title: "Using dragon form to take towers",
      situation: "12:00. Elder Dragon Form is ready and the enemy mid is missing.",
      takeaway: "Use dragon form to push quickly while enemies are not around. Towers are your best reward.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Push mid", text: "Hit the wave and tower in dragon form.", tokens: [{ id: "dk", kind: "ally", hero: "dragon_knight", at: [56, 44] }, { id: "w", kind: "allyCreeps", at: [58, 42] }], focus: "direMidT1" },
        { title: "Retreat on sight", text: "If enemies show up, go back. The tower damage is already done.", tokens: [{ id: "dk", kind: "ally", hero: "dragon_knight", at: [46, 54] }, { id: "e4", kind: "enemy", label: "4", at: [62, 36] }], arrows: [{ from: [56, 44], to: [46, 54], dashed: true }] },
      ],
    },
    {
      id: "dk-tank-lane",
      title: "Winning lane trades as DK",
      situation: "3:00. The enemy mid is a melee hero trading hits.",
      takeaway: "DK wins long trades thanks to armor and regen. Trade when you have the advantage, but don't overcommit.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Trade hits", text: "Stand your ground; you win long exchanges.", tokens: [{ id: "dk", kind: "ally", hero: "dragon_knight", at: [48, 52] }, { id: "em", kind: "enemy", label: "2", at: [52, 48] }] },
        { title: "Stun when they flee", text: "Use Dragon Tail when they try to escape.", tokens: [{ id: "dk", kind: "ally", hero: "dragon_knight", at: [51, 49] }], focus: [52, 48] },
      ],
    },
  ],
};

export default hero;
