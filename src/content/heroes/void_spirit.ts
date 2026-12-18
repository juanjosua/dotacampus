import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "void_spirit",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A slippery midlaner who moves in and out of fights. Aether Remnant pulls the first enemy who walks through it, Dissimilate lets you vanish and reappear in a nearby portal, Resonant Pulse hits enemies around you and gives you a shield, and Astral Step dashes through enemies and slows them.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Resonant Pulse",
      why: "A shield and damage: you win early trades.",
    },
    {
      at: "~15 min",
      what: "Mage Slayer",
      why: "Pros rush it: enemy spells deal less damage to your team.",
    },
    {
      at: "~26 min",
      what: "Manta Style",
      why: "Illusions and a dispel: you stay in fights longer.",
    },
  ],
  teamfight: {
    target: "Supports and squishy cores at the back.",
    position: "At the edge, ready to Astral Step in.",
    commit: "Astral Step in, Pulse for the shield, and Dissimilate out when they turn on you.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Astral Step reaches him.",
    },
    {
      hero: "crystal_maiden",
      why: "You reach her and get out again.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops your escape.",
    },
    {
      hero: "bloodseeker",
      why: "Rupture punishes every Astral Step.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "His stun holds them while you dash through.",
    },
    {
      hero: "witch_doctor",
      why: "Remnant pulls them into Death Ward.",
    },
  ],
  scenarios: [
    {
      id: "void-step-and-vanish",
      title: "Step in, vanish out",
      situation: "19:00. You catch the enemy support next to their mid tower. Their carry is close.",
      takeaway: "Void Spirit can always leave. Use Astral Step to start and Dissimilate to dodge the answer.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Step in",
          text: "Astral Step through the support and Pulse for the shield.",
          tokens: [
            {
              id: "vs",
              kind: "ally",
              at: [48, 50],
              hero: "void_spirit",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [52, 46],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [55, 43],
            },
          ],
          arrows: [
            {
              from: [48, 50],
              to: [53, 45],
            },
          ],
        },
        {
          title: "Vanish",
          text: "Their carry comes. Dissimilate and come back up in a portal away from them.",
          tokens: [
            {
              id: "vs",
              kind: "ally",
              at: [49, 50],
              hero: "void_spirit",
            },
          ],
          arrows: [
            {
              from: [53, 45],
              to: [49, 50],
            },
          ],
          focus: [49, 50],
        },
      ],
    },
  ],
};

export default hero;
