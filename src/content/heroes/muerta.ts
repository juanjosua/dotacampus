import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "muerta",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A ranged carry who shoots from the land of the dead. Dead Shot bounces off a tree or unit and makes enemies run in fear, The Calling sends spirits that slow and silence enemies in an area, Gunslinger sometimes fires a second shot, and Pierce the Veil makes your attacks magic and protects you from physical damage.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads and Falcon Blade",
      why: "The most common first items in public games.",
    },
    {
      at: "Mid game",
      what: "Mjollnir",
      why: "Common to farm faster and fight with lightning.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so you can shoot through stuns.",
    },
  ],
  teamfight: {
    target: "Their carry, while Pierce the Veil makes your hits magic.",
    position: "Behind your team, near trees for Dead Shot.",
    commit: "The Calling where they group, Dead Shot off a tree into them, then Pierce the Veil and shoot.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Pierce the Veil stops her physical hits.",
    },
    {
      hero: "sven",
      why: "His damage cannot hurt you during Pierce the Veil.",
    },
  ],
  weakAgainst: [
    {
      hero: "pugna",
      why: "Decrepify and magic damage hurt you during the Veil.",
    },
    {
      hero: "spirit_breaker",
      why: "Charge catches you behind your team.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity holds them in The Calling.",
    },
    {
      hero: "dark_willow",
      why: "Bramble Maze holds them for Dead Shot.",
    },
  ],
  scenarios: [
    {
      id: "muerta-dead-shot-tree",
      title: "Bounce Dead Shot",
      situation: "19:00. Two enemies chase your support through the bottom river. A tree stands next to them.",
      takeaway: "Dead Shot aimed at a tree bounces in a line behind it. Aim so the bounce goes through the enemies.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They chase",
          text: "Two enemies chase your support toward your jungle.",
          tokens: [
            {
              id: "mu",
              kind: "ally",
              at: [58, 75],
              hero: "muerta",
            },
            {
              id: "a5",
              kind: "ally",
              at: [57, 69],
              label: "5",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [60, 65],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [61, 66],
            },
          ],
        },
        {
          title: "Shoot the tree",
          text: "Dead Shot the tree next to you; it bounces up toward the enemies.",
          arrows: [
            {
              from: [58, 75],
              to: [59, 71],
            },
            {
              from: [59, 71],
              to: [60.5, 65.5],
            },
          ],
          focus: [60.5, 65.5],
        },
        {
          title: "They run in fear",
          text: "Both run away in fear. Your support escapes and you shoot them.",
          tokens: [
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [62, 60],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [63, 61],
            },
          ],
          focus: [62, 61],
        },
      ],
    },
  ],
};

export default hero;
