import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "zuus",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "Zeus: a mid who throws lightning across the map. Arc Lightning jumps between enemies, Lightning Bolt hits a hero and shows the area, Heavenly Jump leaps and slows enemies near you, Static Field adds damage based on the target's health, and Thundergod's Wrath hits every enemy hero on the map.",
  curve: {
    early: 4,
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
      what: "Aghanim's Scepter",
      why: "Common for more damage from the sky.",
    },
    {
      at: "Mid game",
      what: "Kaya and Sange",
      why: "Common for spell damage and health.",
    },
  ],
  teamfight: {
    target: "Everyone: your spells hit every hero.",
    position: "At the back of your team.",
    commit: "Arc Lightning and Bolt the group, Thundergod's Wrath to finish low heroes, and Heavenly Jump away.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Arc Lightning clears images.",
    },
    {
      hero: "meepo",
      why: "Every spell hits each Meepo.",
    },
  ],
  weakAgainst: [
    {
      hero: "pugna",
      why: "Nether Ward punishes your many spells.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you and you die.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for your spells.",
    },
    {
      hero: "lion",
      why: "Hex holds them for Bolt.",
    },
  ],
  scenarios: [
    {
      id: "zeus-wrath",
      title: "Wrath for the kill",
      situation: "17:00. Your team fights at the bottom lane. Two enemies escape with low health.",
      takeaway: "Thundergod's Wrath hits every enemy hero on the map. Use it to finish heroes who escape.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They escape",
          text: "Two enemies run from the fight with low health.",
          tokens: [
            {
              id: "ze",
              kind: "ally",
              at: [42, 54],
              hero: "zuus",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [74, 72],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [76, 70],
            },
          ],
        },
        {
          title: "Wrath",
          text: "Thundergod's Wrath from mid.",
          focus: [75, 71],
        },
        {
          title: "Two kills",
          text: "Both die before they reach their tower.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "x",
              at: [74, 72],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "x",
              at: [76, 70],
            },
          ],
          focus: [75, 71],
        },
      ],
    },
  ],
};

export default hero;
