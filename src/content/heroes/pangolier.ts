import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "pangolier",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A rolling hero who knocks fights apart. Swashbuckle dashes and slashes, Shield Crash jumps and gives damage reduction, Lucky Shot disarms enemies you hit, and Rolling Thunder turns you into a ball that stuns everyone you hit.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Swashbuckle",
      why: "Strong trades in lane.",
    },
    {
      at: "~12 min",
      what: "Diffusal Blade",
      why: "Pros rush it: slow and mana burn.",
    },
    {
      at: "~19 min",
      what: "Blink Dagger",
      why: "Blink in and roll through the fight.",
    },
  ],
  teamfight: {
    target: "A group of enemies: Rolling Thunder stuns them all.",
    position: "At the edge, with Blink ready.",
    commit: "Rolling Thunder through the group, then Shield Crash and Swashbuckle.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Rolling Thunder hits all his illusions.",
    },
    {
      hero: "sniper",
      why: "You roll onto him.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops your roll.",
    },
    {
      hero: "viper",
      why: "His slows and Nethertoxin stop you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for your roll.",
    },
    {
      hero: "tidehunter",
      why: "Roll through enemies held by Ravage.",
    },
  ],
  scenarios: [
    {
      id: "pango-roll-through",
      title: "Roll through the group",
      situation: "22:00. The enemy team groups near their mid tower.",
      takeaway: "Rolling Thunder stuns everyone you hit. Roll through the middle of the group, not the edge.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find the angle",
          text: "Enemies stand close.",
          tokens: [
            {
              id: "pg",
              kind: "ally",
              at: [47, 52],
              hero: "pangolier",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [52, 46],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [53, 44],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [51, 44],
            },
          ],
        },
        {
          title: "Roll",
          text: "Roll straight through the group.",
          tokens: [
            {
              id: "pg",
              kind: "ally",
              at: [55, 42],
              hero: "pangolier",
            },
          ],
          arrows: [
            {
              from: [47, 52],
              to: [55, 42],
            },
          ],
          focus: [52, 45],
        },
      ],
    },
  ],
};

export default hero;
