import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "phantom_assassin",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An assassin with huge critical hits. Stifling Dagger slows and damages from range, Phantom Strike jumps to a target, Blur makes attacks miss you, and Coup de Grace gives you a chance to land a massive critical hit.",
  curve: {
    early: 4,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Power Treads",
      why: "Dagger and Strike make you a strong early farmer.",
    },
    {
      at: "~15 min",
      what: "Battle Fury",
      why: "Pros rush it: fast farm, then you start killing.",
    },
    {
      at: "~22 min",
      what: "Desolator",
      why: "Your critical hits now kill heroes in seconds.",
    },
  ],
  teamfight: {
    target: "Supports and squishy heroes; anyone without escape.",
    position: "At the edge, then Phantom Strike in.",
    commit: "Dagger the target, Strike to them, and hit until they die.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "One Strike and a critical hit kill her.",
    },
    {
      hero: "sniper",
      why: "Phantom Strike reaches him.",
    },
  ],
  weakAgainst: [
    {
      hero: "axe",
      why: "Berserker's Call and Culling Blade kill you.",
    },
    {
      hero: "viper",
      why: "His poison slows and hurts you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Grouped enemies take your critical hits.",
    },
    {
      hero: "dazzle",
      why: "Grave keeps you alive while you hit.",
    },
  ],
  scenarios: [
    {
      id: "pa-dagger-farm",
      title: "Dagger the last hit, keep the lane",
      situation: "3:00. You play the safe lane. The enemy offlaner harasses you.",
      takeaway: "Stifling Dagger takes last hits from range. You keep farming even when they push you back.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "You are harassed",
          text: "The offlaner stands between you and the creeps.",
          tokens: [
            {
              id: "pa",
              kind: "ally",
              at: [75, 82.5],
              hero: "phantom_assassin",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [79.5, 79],
            },
            {
              id: "w",
              kind: "enemyCreeps",
              at: [80.5, 81],
            },
          ],
        },
        {
          title: "Dagger the creep",
          text: "Throw Dagger at the low creep from range. You get the gold without walking in.",
          arrows: [
            {
              from: [75, 82.5],
              to: [80.5, 81],
            },
          ],
          focus: [80.5, 81],
        },
      ],
    },
  ],
};

export default hero;
