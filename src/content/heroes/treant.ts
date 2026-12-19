import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "treant",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tough support who protects towers and allies. Nature's Grasp grows vines that slow and hurt enemies, Leech Seed drains a hero and heals allies around them, Living Armor gives any ally or building on the map armor and regen, Nature's Guise makes you invisible near trees, and Overgrowth roots every enemy near you.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Early game",
      what: "Arcane Boots",
      why: "The most common first boots in public games.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to land Overgrowth on many heroes.",
    },
    {
      at: "Mid game",
      what: "Solar Crest and Force Staff",
      why: "Common items to help allies.",
    },
  ],
  teamfight: {
    target: "Their group: Overgrowth roots everyone near you.",
    position: "Hidden near trees, close enough to blink in.",
    commit: "Blink in, Overgrowth, Leech Seed the key hero, and Living Armor the ally they hit.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Overgrowth roots her in place.",
    },
    {
      hero: "slark",
      why: "Overgrowth stops his escape.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He blinks out before you root him.",
    },
    {
      hero: "life_stealer",
      why: "Rage ignores your root.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Overgrowth then Reverse Polarity holds them long.",
    },
    {
      hero: "tinker",
      why: "Long holds let him cast more.",
    },
  ],
  scenarios: [
    {
      id: "treant-armor-tower",
      title: "Armor the tower",
      situation: "14:00. Three enemies hit your top T1. You are in your bottom jungle.",
      takeaway: "Living Armor works anywhere on the map. Cast it on a tower under attack to buy time for your team.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Tower is hit",
          text: "Three enemies hit your top T1.",
          tokens: [
            {
              id: "tr",
              kind: "ally",
              at: [56, 72],
              hero: "treant",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [17, 36],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [15, 37],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [18, 38],
            },
          ],
        },
        {
          title: "Living Armor",
          text: "Cast Living Armor on the tower from where you stand.",
          arrows: [
            {
              from: [56, 72],
              to: "radTopT1",
              tone: "ally",
            },
          ],
          focus: "radTopT1",
        },
        {
          title: "Tower holds",
          text: "The tower lasts longer and your team arrives to defend.",
          tokens: [
            {
              id: "a2",
              kind: "ally",
              at: [18, 45],
              label: "2",
            },
            {
              id: "a3",
              kind: "ally",
              at: [16, 46],
              label: "3",
            },
          ],
          focus: "radTopT1",
        },
      ],
    },
  ],
};

export default hero;
