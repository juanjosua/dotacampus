import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "doom_bringer",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A demon who eats creeps for gold and takes away an enemy's spells. Devour eats a creep for gold and can copy its abilities, Scorched Earth burns enemies and makes you faster, Infernal Blade burns and stuns, and Doom silences and burns one hero for a long time.",
  curve: {
    early: 3,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Devour",
      why: "Extra gold every time you eat a creep; you farm faster than any offlaner.",
    },
    {
      at: "~19 min",
      what: "Radiance",
      why: "Pros buy it: you burn the jungle and everyone near you in fights.",
    },
    {
      at: "~21 min",
      what: "Blink Dagger",
      why: "Blink in and Doom the enemy carry before the fight starts.",
    },
  ],
  teamfight: {
    target: "The enemy hero whose spells matter most: often their initiator or carry.",
    position: "In front of your team, close to the enemy.",
    commit: "Doom first so they cannot use their spells, then stay in the fight with Scorched Earth.",
  },
  strongAgainst: [
    {
      hero: "puck",
      why: "Doom takes away Phase Shift and his escape.",
    },
    {
      hero: "storm_spirit",
      why: "Doom stops his Ball Lightning.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He takes your mana and Counterspell can block spells.",
    },
    {
      hero: "viper",
      why: "His poison wins the lane against you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Doom the one hero who could break Reverse Polarity.",
    },
    {
      hero: "witch_doctor",
      why: "A silenced hero cannot stop Death Ward.",
    },
  ],
  scenarios: [
    {
      id: "doom-the-initiator",
      title: "Doom the hero who starts the fight",
      situation: "23:00. The enemy team waits at the bottom Roshan pit. Their Magnus has Blink and Reverse Polarity.",
      takeaway: "Doom the hero who would win the fight with one spell. Without it, they have nothing to start with.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find the button",
          text: "Their Magnus hides in the fog. If he lands Reverse Polarity, your team loses.",
          tokens: [
            {
              id: "do",
              kind: "ally",
              at: [58, 70],
              hero: "doom_bringer",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [63, 66],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [66, 61],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [64.5, 60],
            },
          ],
        },
        {
          title: "Doom him first",
          text: "Blink to Magnus and Doom him. Now your team can fight four against four.",
          tokens: [
            {
              id: "do",
              kind: "ally",
              at: [62, 67],
              hero: "doom_bringer",
            },
          ],
          arrows: [
            {
              from: [58, 70],
              to: [62, 67],
            },
          ],
          focus: [63, 66],
        },
      ],
    },
  ],
};

export default hero;
