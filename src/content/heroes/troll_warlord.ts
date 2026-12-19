import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "troll_warlord",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who hits faster the longer he attacks one target. Berserker's Rage switches you between melee and ranged, Whirling Axes slows or blinds enemies depending on your form, Fervor gives more attack speed with every hit on the same target, and Battle Trance makes you unable to die for a few seconds.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Phase Boots",
      why: "Pros buy them first.",
    },
    {
      at: "~14 min",
      what: "Battle Fury",
      why: "Pros buy it to farm fast.",
    },
    {
      at: "~26 min",
      what: "Black King Bar",
      why: "Pros buy it so you can keep hitting through stuns.",
    },
  ],
  teamfight: {
    target: "The closest core you can keep hitting.",
    position: "Front line, with Battle Trance ready.",
    commit: "Walk in with Black King Bar, hit one hero until Fervor stacks, and Battle Trance when you get low.",
  },
  strongAgainst: [
    {
      hero: "abaddon",
      why: "Fervor hits through his shield.",
    },
    {
      hero: "drow_ranger",
      why: "Melee form catches her.",
    },
  ],
  weakAgainst: [
    {
      hero: "winter_wyvern",
      why: "Winter's Curse makes you hit your own team.",
    },
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your healing.",
    },
  ],
  synergies: [
    {
      hero: "oracle",
      why: "False Promise plus Battle Trance keeps you alive.",
    },
    {
      hero: "dazzle",
      why: "Shallow Grave buys more time.",
    },
  ],
  scenarios: [
    {
      id: "troll-battle-trance",
      title: "Trance to win the fight",
      situation: "28:00. Two enemies jump on you near Roshan. You are low.",
      takeaway: "Battle Trance stops you from dying for a few seconds. Use it when you are low and still have targets close.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They jump you",
          text: "Two enemies dive you near the Roshan pit.",
          tokens: [
            {
              id: "tr",
              kind: "ally",
              at: [62, 64],
              hero: "troll_warlord",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [60, 61],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [64, 61],
            },
          ],
        },
        {
          title: "Battle Trance",
          text: "Battle Trance. You cannot die for a few seconds.",
          focus: [62, 64],
        },
        {
          title: "Keep hitting",
          text: "Hit one hero until Fervor stacks. They die first.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [60, 61],
            },
          ],
          focus: [60, 61],
        },
      ],
    },
  ],
};

export default hero;
