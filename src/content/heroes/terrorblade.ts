import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "terrorblade",
  role: "pos1",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A demon carry who pushes towers with illusions. Reflection makes enemy copies that hit them, Conjure Image creates an illusion of you, Metamorphosis makes you ranged and stronger, and Sunder swaps your health with an enemy or ally.",
  curve: {
    early: 3,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Falcon Blade",
      why: "Pros buy it early: more damage for you and your illusions.",
    },
    {
      at: "~16 min",
      what: "Manta Style",
      why: "More illusions to farm and push.",
    },
    {
      at: "~27 min",
      what: "Eye of Skadi",
      why: "Slows and stats: you can fight now.",
    },
  ],
  teamfight: {
    target: "Whoever is hitting you: Sunder swaps your health with theirs.",
    position: "At the edge, in Metamorphosis.",
    commit: "Metamorphosis, Reflection, hit the closest target; Sunder when low.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Your illusions push him off his tower.",
    },
    {
      hero: "viper",
      why: "Sunder flips any lost trade.",
    },
  ],
  weakAgainst: [
    {
      hero: "sand_king",
      why: "Epicenter clears your illusions.",
    },
    {
      hero: "earthshaker",
      why: "Echo Slam with illusions kills you.",
    },
  ],
  synergies: [
    {
      hero: "dazzle",
      why: "Grave keeps you alive to Sunder.",
    },
    {
      hero: "magnataur",
      why: "Empower on your illusions.",
    },
  ],
  scenarios: [
    {
      id: "tb-sunder-when-low",
      title: "Sunder when you are low",
      situation: "25:00. You fight the enemy carry. Your health is low, theirs is high.",
      takeaway: "Sunder swaps health percentages. Use it when you are low and they are high.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "You are low",
          text: "The enemy carry hits you hard.",
          tokens: [
            {
              id: "tb",
              kind: "ally",
              at: [56, 60],
              hero: "terrorblade",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [58, 57],
            },
          ],
        },
        {
          title: "Sunder",
          text: "Sunder them: you get their health, they get yours. Finish them.",
          arrows: [
            {
              from: [56, 60],
              to: [58, 57],
            },
          ],
          focus: [58, 57],
        },
      ],
    },
  ],
};

export default hero;
