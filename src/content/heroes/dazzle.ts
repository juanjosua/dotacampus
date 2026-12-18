import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "dazzle",
  role: "pos5",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A support who stops allies from dying. Shallow Grave keeps an ally alive however much damage they take, Shadow Wave heals allies and hurts enemies next to them, and Poison Touch slows and then stuns.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Poison Touch + Shadow Wave", why: "Slow an enemy and heal your carry in the same trade." },
    { at: "~7 min", what: "Boots of Speed", why: "Pros buy boots early: you must reach your ally in time to save them." },
    { at: "~20 min", what: "Holy Locket", why: "Bigger heals and a charge of healing for your whole fight." },
  ],
  teamfight: {
    target: "The ally the enemy is focusing: usually your carry.",
    position: "Close enough to reach your carry, behind your front line.",
    commit: "Save Shallow Grave for the moment your ally would die, not before.",
  },
  strongAgainst: [
    { hero: "bloodseeker", why: "Shallow Grave makes his Rupture kill nobody." },
    { hero: "juggernaut", why: "Omnislash cannot kill an ally under Shallow Grave." },
  ],
  weakAgainst: [
    { hero: "antimage", why: "Mana Break empties your mana, and Mana Void punishes you for it." },
  ],
  synergies: [
    { hero: "sven", why: "Your saves let him stay in the middle of the fight longer." },
    { hero: "slark", why: "Grave keeps him alive long enough to steal stats." },
  ],
  scenarios: [
    {
      id: "dazzle-grave-late",
      title: "Shallow Grave at the last moment",
      situation: "20:00. Your carry is jumped in your jungle. Three enemies attack them.",
      takeaway: "Grave lasts only a few seconds. Cast it when your ally is almost dead, and let your team turn the fight.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Not yet",
          text: "Your carry still has half health. Heal with Shadow Wave and keep Grave ready.",
          tokens: [
            { id: "dz", kind: "ally", hero: "dazzle", at: [52, 73] },
            { id: "a1", kind: "ally", label: "1", at: [55, 68] },
            { id: "e1", kind: "enemy", label: "1", at: [57, 66] },
            { id: "e2", kind: "enemy", label: "2", at: [53, 65] },
            { id: "e3", kind: "enemy", label: "3", at: [58, 70] },
          ],
        },
        {
          title: "Now",
          text: "Their stuns land and your carry drops low. Grave them now: the enemy uses everything and your carry survives.",
          arrows: [{ from: [52, 73], to: [55, 68] }],
          focus: [55, 68],
        },
      ],
    },
  ],
};

export default hero;
