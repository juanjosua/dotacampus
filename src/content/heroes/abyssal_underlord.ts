import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "abyssal_underlord",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tough offlaner who controls the ground. Firestorm burns an area, Pit of Malice roots everyone who walks in, Atrophy Aura takes damage away from enemies near you, and Fiend's Gate opens a portal so your team can cross the map together.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Firestorm",
      why: "Burns the wave and the enemy heroes behind it; you push and harass at once.",
    },
    {
      at: "~17 min",
      what: "Harpoon",
      why: "Pros buy it to stick to a hero after Pit of Malice.",
    },
    {
      at: "~23 min",
      what: "Black King Bar",
      why: "Pros buy it so you can stand in fights and keep casting.",
    },
  ],
  teamfight: {
    target: "Enemies who stand close together: Pit of Malice roots them all.",
    position: "In front of your team, close enough for Atrophy Aura to touch them.",
    commit: "Pit of Malice where they stand, Firestorm on the rooted group, then hit the weakest hero.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Firestorm and Atrophy Aura punish illusions standing in a group.",
    },
    {
      hero: "meepo",
      why: "Firestorm hits every Meepo at once.",
    },
  ],
  weakAgainst: [
    {
      hero: "pugna",
      why: "Decrepify and Nether Ward punish your spells.",
    },
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops the healing you rely on.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Pit of Malice under a Reverse Polarity group.",
    },
    {
      hero: "faceless_void",
      why: "Rooted heroes cannot walk out of Chronosphere's spot.",
    },
  ],
  scenarios: [
    {
      id: "underlord-gate-defend",
      title: "Gate to a dive",
      situation: "22:00. Your team farms the top lane. Four enemies dive your bottom T2 tower.",
      takeaway: "Fiend's Gate moves your whole team at once. Open it to the fight, not next to your own tower where everyone is dead already.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They dive",
          text: "Four enemies hit your bottom T2 tower.",
          tokens: [
            {
              id: "ul",
              kind: "ally",
              at: "radTopT2",
              hero: "abyssal_underlord",
            },
            {
              id: "a1",
              kind: "ally",
              at: [17, 55],
              label: "1",
            },
            {
              id: "a4",
              kind: "ally",
              at: [18, 51],
              label: "4",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [48, 80],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [46, 78],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [49, 82],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [45, 83],
            },
          ],
        },
        {
          title: "Open the gate",
          text: "Fiend's Gate from your team to the tower. Everyone channels together.",
          arrows: [
            {
              from: "radTopT2",
              to: [44, 79],
            },
          ],
          focus: [44, 79],
        },
        {
          title: "Arrive together",
          text: "Pit of Malice the group under the tower, then Firestorm.",
          tokens: [
            {
              id: "ul",
              kind: "ally",
              at: [44, 79],
              hero: "abyssal_underlord",
            },
            {
              id: "a1",
              kind: "ally",
              at: [43, 77],
              label: "1",
            },
            {
              id: "a4",
              kind: "ally",
              at: [42, 80],
              label: "4",
            },
          ],
          focus: [47, 80],
        },
      ],
    },
  ],
};

export default hero;
