import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "huskar",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mid hero who gets stronger as he loses health. Inner Fire knocks enemies away and silences them, Burning Spear sets your attacks on fire at a cost of your own health, Berserker's Blood gives attack speed and regen the lower your health is, and Life Break jumps onto a hero and takes a share of their health.",
  curve: {
    early: 5,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Burning Spear",
      why: "Stack burns on the enemy mid every time they come to last hit.",
    },
    {
      at: "Early game",
      what: "Armlet of Mordiggian",
      why: "The most common first item; you hit harder and pay health, which you want.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so magic and stuns cannot stop you.",
    },
  ],
  teamfight: {
    target: "A support or spell caster with little health.",
    position: "Close to the front, ready to Life Break.",
    commit: "Life Break onto a low-health hero, Inner Fire the ones who come to help, and keep hitting.",
  },
  strongAgainst: [
    {
      hero: "pudge",
      why: "Burning Spear burns his big health and he cannot heal it back.",
    },
    {
      hero: "invoker",
      why: "You jump on him before he can cast.",
    },
  ],
  weakAgainst: [
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your health regen.",
    },
    {
      hero: "viper",
      why: "Poison and break shut down your passive.",
    },
  ],
  synergies: [
    {
      hero: "dazzle",
      why: "Shallow Grave lets you go even lower.",
    },
    {
      hero: "oracle",
      why: "False Promise lets you fight at very low health.",
    },
  ],
  scenarios: [
    {
      id: "huskar-life-break",
      title: "Jump the support",
      situation: "14:00. The enemy support walks alone to place a ward near the top rune.",
      takeaway: "Life Break hits hardest when the target is full of health. Jump on supports who walk alone.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "A lone support",
          text: "The support walks to ward near the top rune.",
          tokens: [
            {
              id: "hu",
              kind: "ally",
              at: [44, 52],
              hero: "huskar",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [38, 44],
            },
            {
              id: "w1",
              kind: "ward",
              at: [38, 44],
            },
          ],
        },
        {
          title: "Life Break",
          text: "Life Break onto the support. They lose a big share of their health and are slowed.",
          tokens: [
            {
              id: "hu",
              kind: "ally",
              at: [39, 45],
              hero: "huskar",
            },
          ],
          arrows: [
            {
              from: [44, 52],
              to: [38, 44],
            },
          ],
          focus: [38, 44],
        },
        {
          title: "Finish with spears",
          text: "Hit with Burning Spear. Inner Fire if someone comes to help.",
          focus: [38, 44],
        },
      ],
    },
  ],
};

export default hero;
