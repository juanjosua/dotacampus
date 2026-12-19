import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "vengefulspirit",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A ranged hero who can carry or support. Magic Missile stuns a hero, Wave of Terror lowers armor in a line, Vengeance Aura gives nearby allies more damage, and Nether Swap swaps places with any hero, pulling an enemy into your team or an ally out of danger.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads and Falcon Blade",
      why: "The most common first items in public games.",
    },
    {
      at: "Mid game",
      what: "Aghanim's Scepter",
      why: "Common so you leave a fighting image when you die.",
    },
    {
      at: "Mid game",
      what: "Manta Style",
      why: "Common for stats and images.",
    },
  ],
  teamfight: {
    target: "A hero you can swap into your team.",
    position: "Behind your team, in range to swap.",
    commit: "Magic Missile a key hero, Nether Swap an enemy into your team or an ally out, and keep hitting.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Swap pulls him into your team.",
    },
    {
      hero: "drow_ranger",
      why: "Swap pulls her away from safety.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "She jumps on you fast.",
    },
    {
      hero: "spectre",
      why: "She grows stronger than you late.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Swap a hero into Reverse Polarity.",
    },
    {
      hero: "legion_commander",
      why: "Swap a hero into her Duel.",
    },
  ],
  scenarios: [
    {
      id: "venge-swap",
      title: "Swap them in",
      situation: "17:00. Your team stands at your mid T1. The enemy mid stands a little in front of their team.",
      takeaway: "Nether Swap pulls an enemy into your team. Swap the hero who stands a little forward.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They stand forward",
          text: "The enemy mid stands in front of their team.",
          tokens: [
            {
              id: "vs",
              kind: "ally",
              at: [46, 50],
              hero: "vengefulspirit",
            },
            {
              id: "a3",
              kind: "ally",
              at: [42, 54],
              label: "3",
            },
            {
              id: "a4",
              kind: "ally",
              at: [43, 56],
              label: "4",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [49, 47],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [52, 45],
            },
          ],
        },
        {
          title: "Swap",
          text: "Nether Swap the enemy mid. They land in your team.",
          tokens: [
            {
              id: "vs",
              kind: "ally",
              at: [49, 47],
              hero: "vengefulspirit",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [46, 50],
            },
          ],
          arrows: [
            {
              from: [46, 50],
              to: [49, 47],
              tone: "ally",
            },
          ],
          focus: [46, 50],
        },
        {
          title: "Kill",
          text: "Magic Missile them. Your team kills them.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [46, 50],
            },
          ],
          focus: [46, 50],
        },
      ],
    },
  ],
};

export default hero;
