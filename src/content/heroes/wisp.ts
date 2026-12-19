import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "wisp",
  role: "pos4",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "Io: a support who links to an ally. Tether connects you to an ally, shares heals and slows enemies who cross the link, Spirits circle you and hurt enemies they touch, Overcharge gives you and your tethered ally attack speed and damage reduction, and Relocate teleports you and your ally anywhere on the map and back.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Early game",
      what: "Helm of the Dominator",
      why: "Common in public games.",
    },
    {
      at: "Mid game",
      what: "Aghanim's Scepter",
      why: "Common for stronger fights with your ally.",
    },
    {
      at: "Mid game",
      what: "Mekansm",
      why: "Common to heal your team.",
    },
  ],
  teamfight: {
    target: "Your tethered ally's target.",
    position: "Tethered to your strongest core.",
    commit: "Tether your core, Overcharge, and keep them alive; Relocate in or out of fights.",
  },
  strongAgainst: [
    {
      hero: "huskar",
      why: "Tethered heals beat his damage.",
    },
    {
      hero: "sniper",
      why: "Relocate catches him far from his team.",
    },
  ],
  weakAgainst: [
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your heals.",
    },
    {
      hero: "ursa",
      why: "He kills your ally before your heals land.",
    },
  ],
  synergies: [
    {
      hero: "troll_warlord",
      why: "Tether makes him very hard to kill.",
    },
    {
      hero: "gyrocopter",
      why: "Relocate brings his damage anywhere.",
    },
  ],
  scenarios: [
    {
      id: "io-relocate",
      title: "Relocate gank",
      situation: "13:00. You are tethered to your carry in your bottom jungle. The enemy mid is alone at the top rune.",
      takeaway: "Relocate takes you and your tethered ally anywhere and back. Use it to gank, then return.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Tethered",
          text: "You are tethered to your carry.",
          tokens: [
            {
              id: "io",
              kind: "ally",
              at: [56, 70],
              hero: "wisp",
            },
            {
              id: "a1",
              kind: "ally",
              at: [57, 72],
              label: "1",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [40, 43],
            },
          ],
        },
        {
          title: "Relocate",
          text: "Relocate next to the enemy mid. Your carry comes with you.",
          tokens: [
            {
              id: "io",
              kind: "ally",
              at: [41, 45],
              hero: "wisp",
            },
            {
              id: "a1",
              kind: "ally",
              at: [42, 44],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [56, 70],
              to: [41, 45],
              tone: "ally",
            },
          ],
          focus: [40, 43],
        },
        {
          title: "Kill and return",
          text: "Kill them. Relocate brings you both back.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [40, 43],
            },
          ],
          focus: [40, 43],
        },
      ],
    },
  ],
};

export default hero;
