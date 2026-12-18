import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "rattletrap",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who traps heroes in cogs. Battery Assault hits a nearby enemy many times with small stuns, Power Cogs builds a ring that holds enemies inside, Rocket Flare hits and shows an area anywhere on the map, and Hookshot flies you to the first hero in a line.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Battery Assault",
      why: "Win trades in lane.",
    },
    {
      at: "Level 6",
      what: "Hookshot",
      why: "Fly to a hero and stun them.",
    },
    {
      at: "~13 min",
      what: "Tranquil Boots",
      why: "Pros buy them: speed and health to roam.",
    },
  ],
  teamfight: {
    target: "A support or carry alone at the back.",
    position: "At the edge, with a clear Hookshot line.",
    commit: "Hookshot onto them, Power Cogs to trap them, Battery Assault while your team arrives.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Hookshot flies you straight to him.",
    },
    {
      hero: "drow_ranger",
      why: "Cogs hold her so she cannot kite.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops you before you can cog.",
    },
    {
      hero: "faceless_void",
      why: "Chronosphere catches you inside your cogs.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Cogs hold them in Death Ward.",
    },
    {
      hero: "sniper",
      why: "Cogs hold them in his range.",
    },
  ],
  scenarios: [
    {
      id: "clock-cog-trap",
      title: "Trap them in cogs",
      situation: "16:00. An enemy carry farms alone in their jungle.",
      takeaway: "Power Cogs trap a hero inside. Walk close, cog, and let your team kill them.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Get close",
          text: "Walk up from the fog until you stand next to the carry.",
          tokens: [
            {
              id: "cl",
              kind: "ally",
              at: [50, 36],
              hero: "rattletrap",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [54, 30],
            },
          ],
        },
        {
          title: "Cogs",
          text: "Power Cogs around both of you. Battery Assault while your team arrives.",
          tokens: [
            {
              id: "cl",
              kind: "ally",
              at: [54, 31],
              hero: "rattletrap",
            },
            {
              id: "a2",
              kind: "ally",
              at: [50, 34],
              label: "2",
            },
          ],
          arrows: [
            {
              from: [50, 36],
              to: [54, 31],
            },
          ],
          focus: [54, 30],
        },
      ],
    },
  ],
};

export default hero;
