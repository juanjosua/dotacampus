import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "faceless_void",
  role: "pos1",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who stops time. Time Walk dashes and undoes recent damage, Time Dilation freezes enemy cooldowns, Time Lock stuns with your attacks, and Chronosphere freezes everyone inside it except you.",
  curve: {
    early: 3,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Power Treads",
      why: "You can farm and use Time Walk to escape.",
    },
    {
      at: "~15 min",
      what: "Battle Fury",
      why: "Pros rush it: you clear camps and waves fast.",
    },
    {
      at: "~28 min",
      what: "Black King Bar",
      why: "You can Chronosphere and keep hitting.",
    },
  ],
  teamfight: {
    target: "The most enemies you can catch, or the one hero who wins the fight.",
    position: "At the edge, waiting for them to group.",
    commit: "Time Walk in and Chronosphere; let your team hit the frozen enemies.",
  },
  strongAgainst: [
    {
      hero: "puck",
      why: "Chronosphere catches him before he can Phase Shift.",
    },
    {
      hero: "storm_spirit",
      why: "He cannot fly out of Chronosphere.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops you before Chronosphere.",
    },
    {
      hero: "viper",
      why: "His poison and slows hit you hard.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Death Ward shoots enemies frozen in Chronosphere.",
    },
    {
      hero: "sniper",
      why: "His damage hits enemies inside your Chronosphere.",
    },
  ],
  scenarios: [
    {
      id: "fv-chrono-the-group",
      title: "Chronosphere the group, not one hero",
      situation: "30:00. The enemy team stands close together at their mid tier-two tower.",
      takeaway: "Chronosphere works best on many enemies at once. Keep your allies outside so they can hit.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Wait for the group",
          text: "They stand close. Your team is ready behind you.",
          tokens: [
            {
              id: "fv",
              kind: "ally",
              at: [55, 47],
              hero: "faceless_void",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [59, 41],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [60, 39],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [61, 42],
            },
            {
              id: "a2",
              kind: "ally",
              at: [53, 49],
              label: "2",
            },
          ],
        },
        {
          title: "Time Walk and freeze",
          text: "Time Walk in and Chronosphere. Your allies stay outside and hit them all.",
          tokens: [
            {
              id: "fv",
              kind: "ally",
              at: [59.5, 41],
              hero: "faceless_void",
            },
          ],
          arrows: [
            {
              from: [55, 47],
              to: [59.5, 41],
            },
          ],
          focus: [60, 40.5],
        },
      ],
    },
  ],
};

export default hero;
