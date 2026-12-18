import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "earth_spirit",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who controls stone remnants. Boulder Smash kicks a remnant or hero, Rolling Boulder rolls you forward, Geomagnetic Grip pulls a remnant or ally, and Magnetize spreads damage and silence through remnants.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Boulder Smash",
      why: "Kick enemies into your team.",
    },
    {
      at: "~8 min",
      what: "Power Treads",
      why: "Pros buy them first: stats and attack speed.",
    },
    {
      at: "~14 min",
      what: "Spirit Vessel",
      why: "Pros buy it: reduces healing.",
    },
  ],
  teamfight: {
    target: "Enemies standing close: Magnetize spreads between them.",
    position: "At the edge, ready to roll in.",
    commit: "Rolling Boulder in, Geomagnetic Grip to pull, Boulder Smash the target to your team, Magnetize the group.",
  },
  strongAgainst: [
    {
      hero: "storm_spirit",
      why: "Rolling Boulder and a remnant stun catch him after he lands.",
    },
    {
      hero: "puck",
      why: "Magnetize silences him through remnants.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops your combo before you start.",
    },
    {
      hero: "antimage",
      why: "Mana Break drains the mana your combo needs.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Magnetize on a group held by Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while Magnetize spreads.",
    },
  ],
  scenarios: [
    {
      id: "es-kick-to-team",
      title: "Kick them to your team",
      situation: "12:00. An enemy support stands near your mid tower.",
      takeaway: "Boulder Smash kicks enemies away from you. Stand on the far side so you kick them towards your team.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Get behind",
          text: "Walk around so the support is between you and your tower.",
          tokens: [
            {
              id: "es",
              kind: "ally",
              at: [47, 49],
              hero: "earth_spirit",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [44, 52],
            },
          ],
        },
        {
          title: "Kick",
          text: "Boulder Smash them towards your tower. They land near your team and your tower.",
          tokens: [
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [41, 56],
            },
          ],
          arrows: [
            {
              from: [44, 52],
              to: [41, 56],
            },
          ],
          focus: [41, 56],
        },
      ],
    },
  ],
};

export default hero;
