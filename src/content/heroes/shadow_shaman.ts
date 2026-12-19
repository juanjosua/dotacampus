import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "shadow_shaman",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support with many ways to hold a hero. Ether Shock hurts several enemies in a cone, Hex turns a hero into a harmless animal, Shackles holds a hero in place while you channel, and Mass Serpent Ward places wards that attack enemies and buildings.",
  curve: {
    early: 4,
    mid: 3,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Tranquil Boots",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to Hex and Shackle from close.",
    },
    {
      at: "Mid game",
      what: "Aether Lens",
      why: "Common to cast from farther away.",
    },
  ],
  teamfight: {
    target: "Their key hero: Hex then Shackles holds them for a long time.",
    position: "Behind your team, then Blink in.",
    commit: "Hex their key hero, Shackle them, and drop Serpent Wards around them.",
  },
  strongAgainst: [
    {
      hero: "slark",
      why: "Hex and Shackles hold him.",
    },
    {
      hero: "storm_spirit",
      why: "Hex stops his zip.",
    },
  ],
  weakAgainst: [
    {
      hero: "life_stealer",
      why: "Rage ignores your disables.",
    },
    {
      hero: "juggernaut",
      why: "Blade Fury ignores your spells.",
    },
  ],
  synergies: [
    {
      hero: "legion_commander",
      why: "Hex holds them for her Duel.",
    },
    {
      hero: "ursa",
      why: "Long holds let him hit freely.",
    },
  ],
  scenarios: [
    {
      id: "shaman-wards-tower",
      title: "Wards take the tower",
      situation: "16:00. Their bottom T1 has low health. No enemy heroes are near.",
      takeaway: "Mass Serpent Ward hits buildings hard. Use it to take a tower fast when heroes are far.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Tower is low",
          text: "Their bottom T1 is low and no heroes are close.",
          tokens: [
            {
              id: "ss",
              kind: "ally",
              at: [80, 68],
              hero: "shadow_shaman",
            },
            {
              id: "c",
              kind: "allyCreeps",
              at: [80.5, 64],
            },
          ],
        },
        {
          title: "Drop the wards",
          text: "Drop Mass Serpent Ward next to the tower.",
          tokens: [
            {
              id: "w",
              kind: "ward",
              at: [79.5, 62],
            },
          ],
          arrows: [
            {
              from: [80, 68],
              to: [79.5, 62],
              tone: "ally",
            },
          ],
          focus: "direBotT1",
        },
        {
          title: "Tower down",
          text: "The wards take the tower. Walk away before they arrive.",
          tokens: [
            {
              id: "ss",
              kind: "ally",
              at: [80, 74],
              hero: "shadow_shaman",
            },
          ],
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default hero;
