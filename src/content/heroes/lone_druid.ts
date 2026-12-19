import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "lone_druid",
  role: "pos1",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who fights with his Spirit Bear. Summon Spirit Bear gives you a bear that can carry its own items, Spirit Link shares lifesteal and speed between you and the bear, Savage Roar makes enemies run away in fear, Entangle roots enemies who are hit enough times, and True Form turns you into a bear yourself.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Power Treads",
      why: "Pros buy them early for attack speed.",
    },
    {
      at: "~16 min",
      what: "Mjollnir",
      why: "Pros buy it for the bear to farm and push fast.",
    },
    {
      at: "~22 min",
      what: "Aghanim's Scepter",
      why: "Pros buy it to make you and the bear stronger.",
    },
  ],
  teamfight: {
    target: "The hero your bear can stick to and root.",
    position: "Bear in front; you a little behind it.",
    commit: "Send the bear onto their weakest core, Savage Roar if they jump on you, and keep both of you hitting.",
  },
  strongAgainst: [
    {
      hero: "antimage",
      why: "The bear roots him and he cannot blink away.",
    },
    {
      hero: "phantom_lancer",
      why: "Bear and Mjollnir clear his images.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Finger of Death kills the bear fast.",
    },
    {
      hero: "tinker",
      why: "Laser blinds the bear.",
    },
  ],
  synergies: [
    {
      hero: "wisp",
      why: "Tether makes the bear even harder to kill.",
    },
    {
      hero: "chen",
      why: "Two heroes with many units push early.",
    },
  ],
  scenarios: [
    {
      id: "ld-bear-push",
      title: "Bear takes the tower",
      situation: "15:00. The enemy team stands at the top lane. Their bottom T1 has no heroes near it.",
      takeaway: "The bear takes buildings fast. Push where the enemy is not, and keep the bear close to you.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Their heroes are top",
          text: "Four enemies stand in the top lane.",
          tokens: [
            {
              id: "ld",
              kind: "ally",
              at: [76, 72],
              hero: "lone_druid",
            },
            {
              id: "b",
              kind: "allyCreeps",
              at: [78, 70],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [16, 30],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [18, 28],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [17, 32],
            },
          ],
        },
        {
          title: "Walk to the tower",
          text: "Walk with the wave and the bear to their bottom T1.",
          tokens: [
            {
              id: "ld",
              kind: "ally",
              at: [79, 66],
              hero: "lone_druid",
            },
            {
              id: "b",
              kind: "allyCreeps",
              at: [80.5, 63],
            },
          ],
          arrows: [
            {
              from: [78, 70],
              to: [80.5, 63],
            },
          ],
          focus: "direBotT1",
        },
        {
          title: "Tower down",
          text: "The bear hits the tower. Leave before they teleport in.",
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default hero;
