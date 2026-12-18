import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "primal_beast",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A charging beast who runs through fights. Onslaught charges forward and knocks enemies back, Trample damages everything as you walk, Uproar gives you stacks of armor and a roar that pushes enemies away, and Pulverize picks up one hero and slams them again and again.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Phase Boots",
      why: "Pros buy them first: Trample and Phase run you through the enemy lane.",
    },
    {
      at: "~19 min",
      what: "Blink Dagger",
      why: "Blink, Pulverize: you hold the enemy support while your team kills them.",
    },
    {
      at: "~22 min",
      what: "Black King Bar",
      why: "You can Pulverize in the middle of the enemy team.",
    },
  ],
  teamfight: {
    target: "A support or a carry standing alone.",
    position: "At the front; Onslaught from the side to catch them.",
    commit: "Onslaught into the group, Trample through them, then Pulverize the most important target.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Onslaught crosses the distance to him.",
    },
    {
      hero: "crystal_maiden",
      why: "Pulverize holds her until she dies.",
    },
  ],
  weakAgainst: [
    {
      hero: "viper",
      why: "His slows stop you from running through fights.",
    },
    {
      hero: "lion",
      why: "Hex stops you in the middle of your charge.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Pulverize holds the target inside Death Ward.",
    },
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for your Onslaught.",
    },
  ],
  scenarios: [
    {
      id: "pb-onslaught-from-side",
      title: "Onslaught from the side",
      situation: "14:00. The enemy team walks through the river towards your mid tower.",
      takeaway: "Charge from an angle they do not watch. Onslaught knocks them apart and your team catches the slowest one.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Charge from the trees",
          text: "Stand in the trees to the side of their path and charge up Onslaught.",
          tokens: [
            {
              id: "pb",
              kind: "ally",
              at: [38, 50],
              hero: "primal_beast",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [45, 46],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [47, 47],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [46, 44],
            },
          ],
        },
        {
          title: "Pulverize the slow one",
          text: "Onslaught hits the group. Pulverize their support while your team arrives.",
          tokens: [
            {
              id: "pb",
              kind: "ally",
              at: [46, 46.5],
              hero: "primal_beast",
            },
            {
              id: "a2",
              kind: "ally",
              at: [42, 52],
              label: "2",
            },
          ],
          arrows: [
            {
              from: [38, 50],
              to: [46, 46.5],
            },
          ],
          focus: [47, 47],
        },
      ],
    },
  ],
};

export default hero;
