import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "nyx_assassin",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An invisible roamer who bursts heroes. Impale stuns in a line, Mind Flare damages based on the target's mana, Spiked Carapace stuns enemies that hit you, and Vendetta makes you invisible and your next attack deal big damage.",
  curve: {
    early: 3,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 3–4",
      what: "Impale + Mind Flare",
      why: "A stun and burst: you kill supports.",
    },
    {
      at: "Level 6",
      what: "Vendetta",
      why: "Invisible ganks all over the map.",
    },
    {
      at: "~12 min",
      what: "Magic Wand",
      why: "Pros buy it first; then Consecrated Wraps and Blink.",
    },
  ],
  teamfight: {
    target: "Intelligence heroes with lots of mana: Mind Flare hurts them.",
    position: "Invisible near the fight.",
    commit: "Vendetta in, Impale, Mind Flare, and Spiked Carapace when they hit back.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "Mind Flare deals big damage to her.",
    },
    {
      hero: "storm_spirit",
      why: "Mind Flare punishes his mana pool.",
    },
  ],
  weakAgainst: [
    {
      hero: "bounty_hunter",
      why: "Track shows you.",
    },
    {
      hero: "slardar",
      why: "His tracking shows you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Impale the group after Reverse Polarity.",
    },
    {
      hero: "bloodseeker",
      why: "Impale and Rupture: they cannot escape.",
    },
  ],
  scenarios: [
    {
      id: "nyx-vendetta-gank",
      title: "Vendetta gank",
      situation: "13:00. The enemy mid is pushing your mid tower.",
      takeaway: "Vendetta hides you until your first hit. Walk behind the target so they cannot run back.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Walk behind",
          text: "Vendetta and walk behind the enemy mid.",
          tokens: [
            {
              id: "nx",
              kind: "ally",
              at: [48, 46],
              hero: "nyx_assassin",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [44, 53],
            },
          ],
        },
        {
          title: "Hit and Impale",
          text: "Hit with Vendetta, then Impale. Your mid follows up.",
          tokens: [
            {
              id: "nx",
              kind: "ally",
              at: [45, 52],
              hero: "nyx_assassin",
            },
            {
              id: "a2",
              kind: "ally",
              at: [42, 55],
              label: "2",
            },
          ],
          arrows: [
            {
              from: [48, 46],
              to: [45, 52],
            },
          ],
          focus: [44, 53],
        },
      ],
    },
  ],
};

export default hero;
