import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "tinker",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mid who refreshes his spells to cast them again and again. Laser blinds a hero and hurts them, Heat-Seeking Missile hits the nearest enemy heroes, Defense Matrix gives an ally a shield and status resistance, Rearm resets your spells and items, and Keen Conveyance lets you teleport across the map.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Early game",
      what: "Blink Dagger",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Aghanim's Scepter",
      why: "Common for stronger Laser.",
    },
    {
      at: "Mid game",
      what: "Kaya and Sange",
      why: "Common for more spell damage and health.",
    },
  ],
  teamfight: {
    target: "Their supports and anyone who stands still.",
    position: "At the edge of the fight, near trees.",
    commit: "Blink in, Laser and Missiles, Rearm, cast again, and blink away.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Missiles and Laser clear him.",
    },
    {
      hero: "lina",
      why: "You outdamage her from range.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge stops your Rearm.",
    },
    {
      hero: "nyx_assassin",
      why: "He finds you and stops your spells.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for your spells.",
    },
    {
      hero: "treant",
      why: "Long fights let you cast more.",
    },
  ],
  scenarios: [
    {
      id: "tinker-defend",
      title: "Defend with Missiles",
      situation: "20:00. Three enemies push your bottom T2. You are at mid.",
      takeaway: "Keen Conveyance lets you defend any lane. Teleport in, cast everything, Rearm, cast again.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They push",
          text: "Three enemies push your bottom T2.",
          tokens: [
            {
              id: "tk",
              kind: "ally",
              at: [40, 58],
              hero: "tinker",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [48, 81],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [50, 80],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [49, 83],
            },
          ],
        },
        {
          title: "Teleport",
          text: "Keen Conveyance to the tower.",
          tokens: [
            {
              id: "tk",
              kind: "ally",
              at: "radBotT2",
              hero: "tinker",
            },
          ],
          arrows: [
            {
              from: [40, 58],
              to: "radBotT2",
              tone: "ally",
            },
          ],
          focus: "radBotT2",
        },
        {
          title: "Cast and Rearm",
          text: "Laser and Missiles, Rearm, cast again. They leave.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [56, 80],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [57, 81],
            },
          ],
          focus: [50, 81],
        },
      ],
    },
  ],
};

export default hero;
