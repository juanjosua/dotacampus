import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "necrolyte",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who heals himself and his team while hurting enemies. Death Pulse heals allies and hurts enemies around you, Ghost Shroud makes you immune to physical damage and slows enemies near you, Heartstopper Aura drains the health of enemies near you, and Reaper's Scythe kills a low hero and stops their buyback for a while.",
  curve: {
    early: 3,
    mid: 4,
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
      what: "Radiance",
      why: "Common to farm and burn enemies near you.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so you can stay in the fight.",
    },
  ],
  teamfight: {
    target: "A low hero for Reaper's Scythe.",
    position: "In the middle of the fight, where the aura and Pulse reach most.",
    commit: "Walk into the fight, Death Pulse often, Ghost Shroud when they hit you, and Scythe a low hero.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Ghost Shroud stops her hits.",
    },
    {
      hero: "huskar",
      why: "Heartstopper and Pulse outlast him.",
    },
  ],
  weakAgainst: [
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your healing.",
    },
    {
      hero: "antimage",
      why: "He breaks your mana and hits through.",
    },
  ],
  synergies: [
    {
      hero: "wisp",
      why: "Two heroes who heal through fights.",
    },
    {
      hero: "dazzle",
      why: "Shallow Grave and your heals keep allies alive.",
    },
  ],
  scenarios: [
    {
      id: "necro-scythe",
      title: "Scythe the low hero",
      situation: "22:00. A fight is in their jungle. Their carry is at a third of their health.",
      takeaway: "Reaper's Scythe hurts more the less health the target has. Cast it on a low hero to kill them.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Fight starts",
          text: "Your team fights in the Dire jungle.",
          tokens: [
            {
              id: "nc",
              kind: "ally",
              at: [52, 38],
              hero: "necrolyte",
            },
            {
              id: "a1",
              kind: "ally",
              at: [55, 33],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [57, 30],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [53, 28],
            },
          ],
        },
        {
          title: "Pulse",
          text: "Walk in and Death Pulse. Your team heals, they lose health.",
          tokens: [
            {
              id: "nc",
              kind: "ally",
              at: [55, 32],
              hero: "necrolyte",
            },
          ],
          arrows: [
            {
              from: [52, 38],
              to: [55, 32],
            },
          ],
          focus: [55, 31],
        },
        {
          title: "Scythe",
          text: "Their carry is low. Reaper's Scythe kills them.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "x",
              at: [57, 30],
            },
          ],
          arrows: [
            {
              from: [55, 32],
              to: [57, 30],
            },
          ],
          focus: [57, 30],
        },
      ],
    },
  ],
};

export default hero;
