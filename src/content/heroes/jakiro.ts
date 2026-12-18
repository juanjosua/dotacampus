import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "jakiro",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A two-headed dragon support. Dual Breath damages and slows in a cone, Ice Path stuns in a line, Liquid Fire burns buildings and enemies, and Macropyre leaves a long line of fire on the ground.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 2–3",
      what: "Ice Path + Dual Breath",
      why: "A long stun and strong damage in lane.",
    },
    {
      at: "~9 min",
      what: "Boots of Speed",
      why: "Pros buy boots first: you need to reach fights.",
    },
    {
      at: "~24 min",
      what: "Force Staff",
      why: "Save allies and push enemies into your fire.",
    },
  ],
  teamfight: {
    target: "Groups: Ice Path and Macropyre hit lines of enemies.",
    position: "Behind your team.",
    commit: "Ice Path the group, then Macropyre where they must walk.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Macropyre burns his illusions.",
    },
    {
      hero: "sniper",
      why: "Ice Path holds him.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break punishes you.",
    },
  ],
  synergies: [
    {
      hero: "tidehunter",
      why: "Ravage holds them in Macropyre.",
    },
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Ice Path.",
    },
  ],
  scenarios: [
    {
      id: "jakiro-burn-tower",
      title: "Burn the tower with Liquid Fire",
      situation: "12:00. Your team pushes the enemy bottom tier-one tower.",
      takeaway: "Liquid Fire burns buildings: hit the tower with it whenever you push.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Join the push",
          text: "Walk with your team to the enemy tower.",
          tokens: [
            {
              id: "jk",
              kind: "ally",
              at: [80.5, 70],
              hero: "jakiro",
            },
            {
              id: "w",
              kind: "allyCreeps",
              at: [80.5, 66],
            },
          ],
        },
        {
          title: "Fire on the tower",
          text: "Attack the tower with Liquid Fire. It burns faster.",
          tokens: [
            {
              id: "jk",
              kind: "ally",
              at: [80.5, 66],
              hero: "jakiro",
            },
          ],
          arrows: [
            {
              from: [80.5, 70],
              to: [80.5, 66],
            },
          ],
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default hero;
