import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "undying",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who steals strength and fights with zombies. Decay steals strength from enemies and gives it to you, Soul Rip hurts an enemy or heals an ally for every unit near them, Tombstone raises a stone that spawns zombies to slow enemies, and Flesh Golem turns you into a big monster that slows and makes enemies take more damage.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Phase Boots",
      why: "The most common first boots in public games.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to drop Tombstone in the middle of fights.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so you can stay in fights.",
    },
  ],
  teamfight: {
    target: "Their melee heroes; zombies slow them.",
    position: "In the middle of the fight with Flesh Golem.",
    commit: "Tombstone where they fight, Flesh Golem, Decay the group, and Soul Rip an ally who is low.",
  },
  strongAgainst: [
    {
      hero: "pudge",
      why: "Decay steals his strength.",
    },
    {
      hero: "centaur",
      why: "Decay steals his big health.",
    },
  ],
  weakAgainst: [
    {
      hero: "sniper",
      why: "He kills Tombstone from range.",
    },
    {
      hero: "medusa",
      why: "Split Shot kills zombies.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity holds them next to Tombstone.",
    },
    {
      hero: "ursa",
      why: "Flesh Golem makes his targets take more damage.",
    },
  ],
  scenarios: [
    {
      id: "undying-tombstone",
      title: "Tombstone the fight",
      situation: "19:00. Your team fights the enemy in your bottom jungle.",
      takeaway: "Tombstone spawns zombies that slow enemies near it. Drop it where the fight is, so they cannot run.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Fight starts",
          text: "Your team fights in the bottom jungle.",
          tokens: [
            {
              id: "un",
              kind: "ally",
              at: [52, 74],
              hero: "undying",
            },
            {
              id: "a1",
              kind: "ally",
              at: [56, 70],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [58, 67],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [60, 69],
            },
          ],
        },
        {
          title: "Tombstone",
          text: "Drop Tombstone between the heroes.",
          tokens: [
            {
              id: "ts",
              kind: "ward",
              at: [58, 69],
            },
          ],
          arrows: [
            {
              from: [52, 74],
              to: [58, 69],
              tone: "ally",
            },
          ],
          focus: [58, 69],
        },
        {
          title: "They cannot run",
          text: "Zombies slow them. Your team kills them.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [60, 69],
            },
          ],
          focus: [59, 68],
        },
      ],
    },
  ],
};

export default hero;
