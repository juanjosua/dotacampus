import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "keeper_of_the_light",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who gives mana and pushes waves. Illuminate fires a big wave of light, Chakra Magic gives mana, Blinding Light knocks back and blinds, and Spirit Form makes you faster and gives new spells.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Illuminate",
      why: "Clear waves from far away.",
    },
    {
      at: "~7 min",
      what: "Tranquil Boots",
      why: "Pros buy them first: speed and health to move around.",
    },
    {
      at: "~21 min",
      what: "Force Staff",
      why: "Push an ally out of danger or an enemy into your team.",
    },
  ],
  teamfight: {
    target: "Groups: Illuminate hits them all.",
    position: "Far behind your team.",
    commit: "Illuminate the group, Blinding Light whoever dives you.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Illuminate clears his illusions from far away.",
    },
    {
      hero: "crystal_maiden",
      why: "Blinding Light pushes her out of Freezing Field range.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "She jumps on you while you channel.",
    },
    {
      hero: "spirit_breaker",
      why: "Charge finds you while you channel.",
    },
  ],
  synergies: [
    {
      hero: "storm_spirit",
      why: "Chakra Magic gives him mana to fly.",
    },
    {
      hero: "magnataur",
      why: "Illuminate on grouped enemies.",
    },
  ],
  scenarios: [
    {
      id: "kotl-illuminate-wave",
      title: "Illuminate the wave",
      situation: "8:00. A wave pushes your mid tower. Your mid is away.",
      takeaway: "Illuminate clears a wave from far away. Your mid keeps their tower while they look for runes or ganks.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The wave",
          text: "The wave walks up to your mid tower.",
          tokens: [
            {
              id: "kt",
              kind: "ally",
              at: [38, 58],
              hero: "keeper_of_the_light",
            },
            {
              id: "w",
              kind: "enemyCreeps",
              at: [45, 52],
            },
          ],
        },
        {
          title: "Illuminate",
          text: "Channel Illuminate from the trees and release it on the wave.",
          arrows: [
            {
              from: [38, 58],
              to: [45, 52],
            },
          ],
          focus: [45, 52],
        },
      ],
    },
  ],
};

export default hero;
