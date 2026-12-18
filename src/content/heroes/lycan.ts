import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "lycan",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A wolf who pushes lanes and takes towers. Summon Wolves calls wolves that fight with you, Howl lowers enemy armor and attack, Feral Impulse gives your units more damage and regen, and Shapeshift turns you into a very fast wolf with critical hits.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed for you and your pack.",
    },
    {
      at: "~9 min",
      what: "Helm of the Dominator",
      why: "Pros buy it early to add a strong creep to your pack.",
    },
    {
      at: "~25 min",
      what: "Harpoon",
      why: "Pros buy it to reach heroes that run.",
    },
  ],
  teamfight: {
    target: "Towers and enemies who cannot fight your pack.",
    position: "Away from the fight, pushing another lane.",
    commit: "Push a lane while your team holds; join with Shapeshift when needed.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Shapeshift reaches him fast.",
    },
    {
      hero: "drow_ranger",
      why: "Your wolves and you reach her.",
    },
  ],
  weakAgainst: [
    {
      hero: "tidehunter",
      why: "Anchor Smash weakens your whole pack.",
    },
    {
      hero: "sven",
      why: "Storm Hammer and Cleave clear your wolves.",
    },
  ],
  synergies: [
    {
      hero: "windrunner",
      why: "Two pushers who take towers fast.",
    },
    {
      hero: "dazzle",
      why: "Heals keep your pack alive.",
    },
  ],
  scenarios: [
    {
      id: "lycan-split-push",
      title: "Push while they look away",
      situation: "24:00. The enemy groups at mid. Top lane is empty.",
      takeaway: "Lycan takes towers fast. Push the lane far from the enemy, and leave when they come.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find the empty lane",
          text: "The enemy team groups at mid.",
          tokens: [
            {
              id: "ly",
              kind: "ally",
              at: [18, 28],
              hero: "lycan",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [50, 47],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [51, 45],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [53, 46],
            },
          ],
        },
        {
          title: "Push with your pack",
          text: "Summon Wolves and hit the tower. It falls before they can rotate.",
          tokens: [
            {
              id: "ly",
              kind: "ally",
              at: [23, 20],
              hero: "lycan",
            },
          ],
          arrows: [
            {
              from: [18, 28],
              to: [24.7, 19.1],
            },
          ],
          focus: "direTopT1",
        },
      ],
    },
  ],
};

export default hero;
