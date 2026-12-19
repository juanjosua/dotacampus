import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "pugna",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who takes buildings and drains life. Nether Blast hurts enemies and buildings in an area, Decrepify makes a unit unable to attack or be attacked but weak to magic, Nether Ward hurts enemies who cast spells near it, and Life Drain takes health from an enemy or gives it to an ally.",
  curve: {
    early: 4,
    mid: 3,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Arcane Boots",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Glimmer Cape",
      why: "Common to save yourself and allies.",
    },
    {
      at: "Mid game",
      what: "Aether Lens",
      why: "Common to cast from farther away.",
    },
  ],
  teamfight: {
    target: "Heroes who rely on spells, near your Nether Ward.",
    position: "Behind your team, near the Ward.",
    commit: "Drop Nether Ward where they will cast, Decrepify the ally they jump on, and Life Drain the hero who stays.",
  },
  strongAgainst: [
    {
      hero: "storm_spirit",
      why: "Nether Ward hurts every zip.",
    },
    {
      hero: "zuus",
      why: "Nether Ward hurts his many spells.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Spell shield and blink kill you fast.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you and you die.",
    },
  ],
  synergies: [
    {
      hero: "chen",
      why: "Many units push buildings with Nether Blast.",
    },
    {
      hero: "lich",
      why: "Two supports with heavy magic damage.",
    },
  ],
  scenarios: [
    {
      id: "pugna-ward-fight",
      title: "Ward before the fight",
      situation: "18:00. Their team gathers near their mid T1. A fight will start soon.",
      takeaway: "Nether Ward hurts enemies who cast spells near it. Place it before the fight, where they must stand.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They gather",
          text: "Four enemies wait near their mid T1.",
          tokens: [
            {
              id: "pg",
              kind: "ally",
              at: [44, 54],
              hero: "pugna",
            },
            {
              id: "a1",
              kind: "ally",
              at: [43, 52],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [51, 46],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [53, 45],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [50, 44],
            },
          ],
        },
        {
          title: "Place the Ward",
          text: "Drop Nether Ward between the teams.",
          tokens: [
            {
              id: "nw",
              kind: "ward",
              at: [47, 49],
            },
          ],
          arrows: [
            {
              from: [44, 54],
              to: [47, 49],
              tone: "ally",
            },
          ],
          focus: [47, 49],
        },
        {
          title: "They cast",
          text: "They cast spells near the Ward and take damage for each one.",
          focus: [48, 48],
        },
      ],
    },
  ],
};

export default hero;
