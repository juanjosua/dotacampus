import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "clinkz",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An invisible ranged carry. Strafe attacks very fast, Searing Arrows add damage, Skeleton Walk makes you invisible, and Death Pact eats a creep to gain health and damage.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed for Strafe.",
    },
    {
      at: "~15 min",
      what: "Desolator",
      why: "Your Strafe kills heroes in seconds.",
    },
    {
      at: "~30 min",
      what: "Hurricane Pike",
      why: "More range and an escape.",
    },
  ],
  teamfight: {
    target: "Supports and heroes without escape.",
    position: "Invisible at the edge.",
    commit: "Skeleton Walk in, Strafe the target, and walk away invisible.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "You kill her before she moves.",
    },
    {
      hero: "sniper",
      why: "You reach him invisible.",
    },
  ],
  weakAgainst: [
    {
      hero: "bounty_hunter",
      why: "Track shows you.",
    },
    {
      hero: "axe",
      why: "Berserker's Call and he kills you up close.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Grouped enemies for your fast attacks.",
    },
    {
      hero: "dazzle",
      why: "Grave keeps you alive.",
    },
  ],
  scenarios: [
    {
      id: "clinkz-pick-support",
      title: "Pick off the lonely support",
      situation: "18:00. An enemy support wards near the top Roshan pit alone.",
      takeaway: "Clinkz kills heroes alone. Wait for a lonely target, kill them, and walk away.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Walk in invisible",
          text: "Skeleton Walk to the support.",
          tokens: [
            {
              id: "cl",
              kind: "ally",
              at: [38, 46],
              hero: "clinkz",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [34, 38],
            },
          ],
        },
        {
          title: "Strafe",
          text: "Strafe and kill them before help arrives. Walk away invisible.",
          tokens: [
            {
              id: "cl",
              kind: "ally",
              at: [36, 41],
              hero: "clinkz",
            },
          ],
          arrows: [
            {
              from: [38, 46],
              to: [36, 41],
            },
          ],
          focus: [34, 38],
        },
      ],
    },
  ],
};

export default hero;
