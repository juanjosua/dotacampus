import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "weaver",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A slippery ranged carry. The Swarm attaches beetles that lower armor, Shukuchi makes you invisible and fast, Geminate Attack makes you attack twice, and Time Lapse sends you back in time a few seconds, healing what you lost.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Falcon Blade",
      why: "Pros buy it first: more damage and mana for Shukuchi.",
    },
    {
      at: "~17 min",
      what: "Desolator",
      why: "Your double attacks kill heroes quickly.",
    },
    {
      at: "Level 6",
      what: "Time Lapse",
      why: "Undo a bad fight: you come back with full health.",
    },
  ],
  teamfight: {
    target: "Supports and squishy heroes, after the stuns are used.",
    position: "Invisible near the fight.",
    commit: "Shukuchi in, hit the weakest target, and Time Lapse if you get focused.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Shukuchi reaches him and he cannot see you.",
    },
    {
      hero: "crystal_maiden",
      why: "You kill her before she can react.",
    },
  ],
  weakAgainst: [
    {
      hero: "bounty_hunter",
      why: "Track shows you.",
    },
    {
      hero: "lion",
      why: "Hex stops you before Time Lapse.",
    },
  ],
  synergies: [
    {
      hero: "dazzle",
      why: "Grave plus Time Lapse: almost impossible to kill.",
    },
    {
      hero: "magnataur",
      why: "Grouped enemies take your Swarm.",
    },
  ],
  scenarios: [
    {
      id: "weaver-time-lapse",
      title: "Time Lapse at the right time",
      situation: "22:00. You attack a support and their team turns on you.",
      takeaway: "Time Lapse returns you to where you were a few seconds ago with that health. Use it after their burst, not before.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "You are focused",
          text: "Their stuns and damage hit you.",
          tokens: [
            {
              id: "we",
              kind: "ally",
              at: [54, 40],
              hero: "weaver",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [56, 37],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [58, 40],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [55, 43],
            },
          ],
        },
        {
          title: "Lapse back",
          text: "Once their spells are used, Time Lapse. You return to full health a few steps back.",
          tokens: [
            {
              id: "we",
              kind: "ally",
              at: [51, 44],
              hero: "weaver",
            },
          ],
          arrows: [
            {
              from: [54, 40],
              to: [51, 44],
            },
          ],
          focus: [51, 44],
        },
      ],
    },
  ],
};

export default hero;
