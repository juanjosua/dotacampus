import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "riki",
  role: "pos2",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An invisible assassin. Smoke Screen silences and slows in an area, Blink Strike jumps behind a target, Tricks of the Trade makes you hit everyone in an area while you cannot be targeted, and Cloak and Dagger keeps you invisible and adds damage when you hit from behind.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "~10 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed and stats.",
    },
    {
      at: "~17 min",
      what: "Diffusal Blade",
      why: "Pros buy it: slow and mana burn.",
    },
    {
      at: "~30 min",
      what: "Manta Style",
      why: "Illusions and a dispel.",
    },
  ],
  teamfight: {
    target: "Supports and heroes who cannot see you.",
    position: "Invisible at the back of the enemy.",
    commit: "Smoke Screen the group, Blink Strike a support, then Tricks of the Trade to hit them all.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "She cannot run or see you.",
    },
    {
      hero: "sniper",
      why: "Blink Strike reaches him.",
    },
  ],
  weakAgainst: [
    {
      hero: "bounty_hunter",
      why: "Track shows you to his whole team.",
    },
    {
      hero: "slardar",
      why: "Corrosive Haze shows you and lowers your armor.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Tricks of the Trade on a group held by Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them in Tricks of the Trade.",
    },
  ],
  scenarios: [
    {
      id: "riki-pick-support",
      title: "Pick off a support",
      situation: "14:00. An enemy support places wards alone in their jungle.",
      takeaway: "You are invisible. Pick off supports when they walk alone, and leave before help arrives.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find the support",
          text: "The support is alone, far from their team.",
          tokens: [
            {
              id: "ri",
              kind: "ally",
              at: [50, 36],
              hero: "riki",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [54, 30],
            },
          ],
        },
        {
          title: "Blink Strike",
          text: "Blink Strike behind them and hit from behind for extra damage.",
          tokens: [
            {
              id: "ri",
              kind: "ally",
              at: [55, 29],
              hero: "riki",
            },
          ],
          arrows: [
            {
              from: [50, 36],
              to: [55, 29],
            },
          ],
          focus: [54, 30],
        },
      ],
    },
  ],
};

export default hero;
