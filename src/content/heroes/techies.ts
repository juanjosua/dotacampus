import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "techies",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who controls space with explosives. Sticky Bomb sticks to a hero and explodes with a slow, Reactive Tazer gives speed and disarms anyone who hits you, Blast Off! jumps you into enemies, and Proximity Mines blow up anyone who walks over them.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Sticky Bomb",
      why: "Strong harass and slow in lane.",
    },
    {
      at: "~14 min",
      what: "Arcane Boots",
      why: "Pros buy them: your bombs and mines need mana.",
    },
    {
      at: "~25 min",
      what: "Solar Crest",
      why: "Pros buy it to make your carry stronger in fights.",
    },
  ],
  teamfight: {
    target: "Heroes who must walk through a narrow path.",
    position: "Behind your team, mines placed before the fight.",
    commit: "Mine the path, Sticky Bomb the first enemy, Reactive Tazer if they dive you.",
  },
  strongAgainst: [
    {
      hero: "bloodseeker",
      why: "He chases low heroes down the paths you mined.",
    },
    {
      hero: "pudge",
      why: "Mines in the river punish his rotations.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge reaches you before mines help.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you directly.",
    },
  ],
  synergies: [
    {
      hero: "tidehunter",
      why: "Ravage holds them on your mines.",
    },
    {
      hero: "magnataur",
      why: "Skewer them onto your mines.",
    },
  ],
  scenarios: [
    {
      id: "techies-mine-path",
      title: "Mine their path",
      situation: "20:00. Your team will fight at the top Roshan pit. The enemy comes from their jungle.",
      takeaway: "Proximity Mines are strongest where the enemy must walk. Place them before the fight, not during it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Read their path",
          text: "The enemy will come from their jungle to the pit.",
          tokens: [
            {
              id: "te",
              kind: "ally",
              at: [36, 46],
              hero: "techies",
            },
            {
              id: "w1",
              kind: "ward",
              at: [34, 42],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [42, 28],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [44, 30],
            },
          ],
        },
        {
          title: "Mine the entrance",
          text: "Place mines at the pit's entrance from their side.",
          arrows: [
            {
              from: [36, 46],
              to: [36, 35],
            },
          ],
          focus: [36, 35],
        },
        {
          title: "They walk in",
          text: "They walk over the mines and lose half their health before the fight.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [36, 35],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [37, 34],
            },
          ],
          arrows: [
            {
              from: [42, 28],
              to: [36, 35],
              tone: "enemy",
            },
          ],
          focus: [36, 35],
        },
      ],
    },
  ],
};

export default hero;
