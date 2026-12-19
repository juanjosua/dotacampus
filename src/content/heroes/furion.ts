import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "furion",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who is everywhere at once. Sprout traps a hero inside a ring of trees, Teleportation takes you to any point on the map, Nature's Call turns trees into treants that fight and push, Curse of the Oldgrowth slows and burns enemies your treants hit, and Wrath of Nature bounces damage between enemies across the map.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Sprout",
      why: "Trap the enemy laner and hit them, or trap yourself to stop a gank.",
    },
    {
      at: "Early game",
      what: "Power Treads and Spirit Vessel",
      why: "The most common first items in public games.",
    },
    {
      at: "Mid game",
      what: "Mjollnir",
      why: "A common pick to farm faster and push lanes alone.",
    },
  ],
  teamfight: {
    target: "A hero alone at the edge of the fight; Sprout traps them.",
    position: "Away from the fight, pushing a lane until it starts.",
    commit: "Teleport in behind them, Sprout the hero who runs, and Wrath of Nature when several enemies are low.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Teleport behind him and Sprout him away from his team.",
    },
    {
      hero: "drow_ranger",
      why: "Sprout traps her and she cannot run.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge finds you when you split push alone.",
    },
    {
      hero: "storm_spirit",
      why: "He catches you the moment you teleport.",
    },
  ],
  synergies: [
    {
      hero: "tinker",
      why: "Two heroes who push lanes far apart.",
    },
    {
      hero: "lion",
      why: "Sprout holds the hero still for Finger of Death.",
    },
  ],
  scenarios: [
    {
      id: "np-split-push",
      title: "Push where they are not",
      situation: "21:00. All five enemies stand at your mid T2. The bottom lane is empty.",
      takeaway: "Your teleport makes the enemy choose: defend their tower or fight your team. Push the lane they are farthest from.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They group mid",
          text: "Five enemies push your mid tower.",
          tokens: [
            {
              id: "np",
              kind: "ally",
              at: [60, 72],
              hero: "furion",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [36, 59],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [35, 61],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [37, 62],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [34, 60],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [36, 63],
            },
          ],
        },
        {
          title: "Teleport to their tower",
          text: "Teleport to the enemy bottom lane and call treants on the wave.",
          tokens: [
            {
              id: "np",
              kind: "ally",
              at: [80.5, 52],
              hero: "furion",
            },
            {
              id: "c1",
              kind: "allyCreeps",
              at: [80.5, 50],
            },
          ],
          arrows: [
            {
              from: [60, 72],
              to: [80.5, 52],
            },
          ],
          focus: "direBotT2",
        },
        {
          title: "They must choose",
          text: "Hit the tower. If they walk to you, your team takes their mid tower.",
          arrows: [
            {
              from: [36, 61],
              to: [70, 50],
              tone: "enemy",
            },
          ],
          focus: "direBotT2",
        },
      ],
    },
  ],
};

export default hero;
