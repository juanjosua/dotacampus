import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "monkey_king",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who jumps between trees. Boundless Strike stuns in a line, Tree Dance lets you jump between trees, Jingu Mastery gives big hits and lifesteal after four hits on a hero, and Wukong's Command creates a ring of soldiers.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Jingu Mastery",
      why: "Strong trades and lifesteal.",
    },
    {
      at: "~17 min",
      what: "Radiance",
      why: "Pros buy it: faster farm.",
    },
    {
      at: "~23 min",
      what: "Aghanim's Scepter",
      why: "More damage in fights.",
    },
  ],
  teamfight: {
    target: "Groups: Wukong's Command hits everyone in the ring.",
    position: "In trees near the fight.",
    commit: "Wukong's Command on the group, Boundless Strike through them.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "You jump onto her.",
    },
    {
      hero: "sniper",
      why: "You reach him through trees.",
    },
  ],
  weakAgainst: [
    {
      hero: "axe",
      why: "Berserker's Call and Culling Blade kill you on the ground.",
    },
    {
      hero: "viper",
      why: "His slows stop your jumps.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them inside your ring.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them in Wukong's Command.",
    },
  ],
  scenarios: [
    {
      id: "mk-tree-escape",
      title: "Jump through the trees",
      situation: "14:00. Two enemies chase you in your jungle.",
      takeaway: "Tree Dance lets you escape over trees. Jump away from the enemy.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They chase",
          text: "Two enemies run after you.",
          tokens: [
            {
              id: "mk",
              kind: "ally",
              at: [60, 72],
              hero: "monkey_king",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [57, 68],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [62, 68],
            },
          ],
        },
        {
          title: "Jump away",
          text: "Tree Dance away through the trees.",
          tokens: [
            {
              id: "mk",
              kind: "ally",
              at: [64, 78],
              hero: "monkey_king",
            },
          ],
          arrows: [
            {
              from: [60, 72],
              to: [64, 78],
            },
          ],
          focus: [64, 78],
        },
      ],
    },
  ],
};

export default hero;
