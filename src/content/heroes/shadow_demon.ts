import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "shadow_demon",
  role: "pos5",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who saves allies and sets up kills. Disruption banishes a hero and makes illusions of them, Disseminate shares damage, Shadow Poison stacks damage you release later, and Demonic Purge slows and removes buffs.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 2–3",
      what: "Disruption",
      why: "Save your carry or set up a gank.",
    },
    {
      at: "~8 min",
      what: "Boots of Speed",
      why: "Pros buy boots first: reach fights in time.",
    },
    {
      at: "~26 min",
      what: "Blink Dagger",
      why: "Blink in to Disruption a key target.",
    },
  ],
  teamfight: {
    target: "Your ally under attack, or the enemy you want to set up.",
    position: "Behind your team, within range.",
    commit: "Disruption the ally being burst, Demonic Purge the enemy carry.",
  },
  strongAgainst: [
    {
      hero: "bloodseeker",
      why: "Disruption saves Ruptured allies.",
    },
    {
      hero: "juggernaut",
      why: "Purge removes Blade Fury's protection.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break and Void punish you.",
    },
    {
      hero: "puck",
      why: "He silences you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Disruption sets up Reverse Polarity.",
    },
    {
      hero: "witch_doctor",
      why: "Disruption into Cask.",
    },
  ],
  scenarios: [
    {
      id: "sd-disruption-save",
      title: "Disruption to save",
      situation: "19:00. Your carry is caught by three enemies.",
      takeaway: "Disruption banishes your ally for a moment. Use it right as their big spell would land.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They are diving",
          text: "Your carry is stunned. Their burst is coming.",
          tokens: [
            {
              id: "sd",
              kind: "ally",
              at: [52, 70],
              hero: "shadow_demon",
            },
            {
              id: "a1",
              kind: "ally",
              at: [55, 66],
              label: "1",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [57, 63],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [58, 67],
            },
          ],
        },
        {
          title: "Banish your carry",
          text: "Disruption your carry. Their burst misses.",
          arrows: [
            {
              from: [52, 70],
              to: [55, 66],
            },
          ],
          focus: [55, 66],
        },
      ],
    },
  ],
};

export default hero;
