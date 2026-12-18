import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "abaddon",
  role: "pos3",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A tanky hero who is very hard to kill. Mist Coil heals an ally or hurts an enemy, Aphotic Shield blocks damage and removes debuffs, Curse of Avernus slows enemies you hit, and Borrowed Time turns damage into healing.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Mist Coil + Aphotic Shield", why: "You win trades in lane and save your support." },
    { at: "~8 min", what: "Phase Boots", why: "You chase and stay on top of enemies." },
    { at: "~18 min", what: "Aghanim's Scepter", why: "Pros buy it next: you protect your team even better." },
  ],
  teamfight: {
    target: "Allies being focused, and the enemy you can stick to.",
    position: "In front of your team.",
    commit: "Shield your stunned ally, Coil whoever is low, and stay in the fight: Borrowed Time saves you.",
  },
  strongAgainst: [
    { hero: "bane", why: "Aphotic Shield removes his Nightmare and Grip." },
    { hero: "lion", why: "Your shield removes his Hex from allies." },
  ],
  weakAgainst: [
    { hero: "antimage", why: "Mana Break leaves you without spells." },
  ],
  synergies: [
    { hero: "slark", why: "Shield removes stuns he cannot remove himself." },
    { hero: "sven", why: "Shield and Coil keep him alive in the middle of the fight." },
  ],
  scenarios: [
    {
      id: "abaddon-shield-the-stunned",
      title: "Shield the stunned ally",
      situation: "21:00. The enemy stuns your carry in the middle of the river.",
      takeaway: "Aphotic Shield removes most debuffs. Use it on the ally who is stunned, not on yourself.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Your carry is stuck",
          text: "Their stun lands on your carry. Three enemies walk in.",
          tokens: [
            { id: "ab", kind: "ally", hero: "abaddon", at: [54, 62] },
            { id: "a1", kind: "ally", label: "1", at: [57, 58] },
            { id: "e1", kind: "enemy", label: "1", at: [60, 55] },
            { id: "e3", kind: "enemy", label: "3", at: [59, 59] },
          ],
        },
        {
          title: "Shield and Coil",
          text: "Shield your carry: the stun ends and the shield blocks damage. Coil the enemy carry.",
          arrows: [{ from: [54, 62], to: [57, 58] }, { from: [54, 62], to: [60, 55] }],
          focus: [57, 58],
        },
      ],
    },
  ],
};

export default hero;
