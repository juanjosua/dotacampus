import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "grimstroke",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who paints enemies into place. Stroke of Fate damages and slows in a line, Phantom's Embrace silences and hurts a hero unless they kill the phantom, Ink Swell gives an ally speed and stuns enemies near them, and Soulbind links two enemies so your spells hit both.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Stroke of Fate",
      why: "Long-range damage: you win the lane.",
    },
    {
      at: "Level 6",
      what: "Soulbind",
      why: "Link two enemies: every spell hits both.",
    },
    {
      at: "~15 min",
      what: "Arcane Boots",
      why: "Pros buy them: your spells cost a lot of mana.",
    },
  ],
  teamfight: {
    target: "Two enemies standing close: Soulbind links them.",
    position: "Behind your team.",
    commit: "Soulbind two enemies, then Stroke of Fate and Phantom's Embrace hit both.",
  },
  strongAgainst: [
    {
      hero: "puck",
      why: "Phantom's Embrace silences him.",
    },
    {
      hero: "storm_spirit",
      why: "Embrace and Soulbind stop his escape.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break and Void punish you.",
    },
    {
      hero: "phantom_assassin",
      why: "She kills you before you cast.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Soulbind after Reverse Polarity hits two heroes twice.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them for your combo.",
    },
  ],
  scenarios: [
    {
      id: "grim-soulbind-pair",
      title: "Soulbind two at once",
      situation: "20:00. Two enemy heroes walk together near your mid tower.",
      takeaway: "Soulbind links two heroes close together. Then every spell you cast on one hits the other too.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find a pair",
          text: "Two enemies walk side by side.",
          tokens: [
            {
              id: "gr",
              kind: "ally",
              at: [38, 58],
              hero: "grimstroke",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [44, 52],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [45, 53],
            },
          ],
        },
        {
          title: "Bind and Stroke",
          text: "Soulbind one, then Stroke of Fate and Embrace both.",
          arrows: [
            {
              from: [38, 58],
              to: [44.5, 52.5],
            },
          ],
          focus: [44.5, 52.5],
        },
      ],
    },
  ],
};

export default hero;
