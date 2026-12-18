import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "disruptor",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who traps enemies. Thunder Strike hits a target several times, Glimpse sends an enemy back to where they were a few seconds ago, Kinetic Field makes a wall, and Static Storm silences everyone in an area.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Thunder Strike",
      why: "Strong harass.",
    },
    {
      at: "Level 6",
      what: "Static Storm",
      why: "Silence everyone in the area.",
    },
    {
      at: "~15 min",
      what: "Arcane Boots",
      why: "Pros buy them: your spells need mana every fight.",
    },
  ],
  teamfight: {
    target: "Enemies standing close: Static Storm silences them.",
    position: "Behind your team.",
    commit: "Kinetic Field around the enemies, then Static Storm inside it so no one can cast or leave.",
  },
  strongAgainst: [
    {
      hero: "antimage",
      why: "Glimpse brings him back after Blink.",
    },
    {
      hero: "storm_spirit",
      why: "Static Storm silences his escape.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "She kills you before you can cast.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Static Storm on a group held by Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them inside your Field and Storm.",
    },
  ],
  scenarios: [
    {
      id: "disruptor-glimpse-field",
      title: "Glimpse into a Field",
      situation: "16:00. An enemy runs away after a fight.",
      takeaway: "Glimpse sends them back to where they were. Put a Kinetic Field there first.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They run",
          text: "An enemy runs away from the fight with low health.",
          tokens: [
            {
              id: "ds",
              kind: "ally",
              at: [52, 62],
              hero: "disruptor",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [56, 58],
            },
          ],
        },
        {
          title: "Glimpse and Field",
          text: "Kinetic Field where they stood a few seconds ago, then Glimpse: they return inside the wall.",
          arrows: [
            {
              from: [52, 62],
              to: [56, 58],
            },
          ],
          focus: [56, 58],
        },
      ],
    },
  ],
};

export default hero;
