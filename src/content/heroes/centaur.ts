import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "centaur",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A very tough offlaner who starts fights. Hoof Stomp stuns everyone near you after a short windup, Double Edge hits hard at a cost to your own health, Retaliate hurts anyone who attacks you, and Stampede makes your whole team run fast through the enemy.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Double Edge",
      why: "Big burst on the enemy support when they come close.",
    },
    {
      at: "~19 min",
      what: "Blink Dagger",
      why: "Pros buy it to land Hoof Stomp on several heroes.",
    },
    {
      at: "~20 min",
      what: "Heart of Tarrasque",
      why: "Pros buy it to stay alive at the front of every fight.",
    },
  ],
  teamfight: {
    target: "Heroes who stand close together for Hoof Stomp.",
    position: "First into the fight, from fog.",
    commit: "Blink in, Hoof Stomp, Double Edge the weakest hero; Stampede when your team must reach or escape a fight.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Retaliate hurts her for every hit.",
    },
    {
      hero: "troll_warlord",
      why: "His fast attacks feed your Retaliate.",
    },
  ],
  weakAgainst: [
    {
      hero: "life_stealer",
      why: "Feast eats through your big health.",
    },
    {
      hero: "silencer",
      why: "Global Silence stops your Stomp and Stampede.",
    },
  ],
  synergies: [
    {
      hero: "dark_seer",
      why: "Vacuum pulls them together for Hoof Stomp.",
    },
    {
      hero: "sniper",
      why: "Stampede saves him and gets him into position.",
    },
  ],
  scenarios: [
    {
      id: "centaur-stampede-save",
      title: "Stampede out",
      situation: "28:00. Your team is caught on the Dire side of the river. Four enemies chase.",
      takeaway: "Stampede is also a way out. Use it before your team is stunned, and run toward your towers.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Caught",
          text: "Four enemies come from fog behind your team.",
          tokens: [
            {
              id: "ce",
              kind: "ally",
              at: [56, 48],
              hero: "centaur",
            },
            {
              id: "a1",
              kind: "ally",
              at: [58, 46],
              label: "1",
            },
            {
              id: "a5",
              kind: "ally",
              at: [57, 50],
              label: "5",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [61, 44],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [63.5, 45.5],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [60, 42],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [64, 43],
            },
          ],
        },
        {
          title: "Stampede",
          text: "Stampede now. Your team runs at full speed through the river.",
          arrows: [
            {
              from: [57, 48],
              to: [44, 60],
              tone: "ally",
            },
          ],
          focus: [50, 54],
        },
        {
          title: "Safe at the tower",
          text: "Your team is under your tower before their spells land.",
          tokens: [
            {
              id: "ce",
              kind: "ally",
              at: [42, 58],
              hero: "centaur",
            },
            {
              id: "a1",
              kind: "ally",
              at: [41, 56],
              label: "1",
            },
            {
              id: "a5",
              kind: "ally",
              at: [43, 60],
              label: "5",
            },
          ],
          focus: "radMidT1",
        },
      ],
    },
  ],
};

export default hero;
