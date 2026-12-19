import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "ursa",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who kills one hero very fast. Earthshock slows enemies near you, Overpower gives you a few very fast attacks, Fury Swipes adds damage with every hit on the same target, and Enrage cuts the damage you take and makes Fury Swipes stronger.",
  curve: {
    early: 3,
    mid: 4,
    late: 3,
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
      at: "~18 min",
      what: "Blink Dagger",
      why: "Pros buy it to jump on heroes.",
    },
  ],
  teamfight: {
    target: "Their carry or a support who cannot escape.",
    position: "In fog, close enough to blink in.",
    commit: "Blink in, Overpower, Earthshock, and hit one hero; Enrage when they focus you.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Fury Swipes kills the real one fast.",
    },
    {
      hero: "wisp",
      why: "You kill the tethered hero before Io can save them.",
    },
  ],
  weakAgainst: [
    {
      hero: "winter_wyvern",
      why: "Winter's Curse turns your hits on your team.",
    },
    {
      hero: "kunkka",
      why: "X Marks pulls you out of the fight.",
    },
  ],
  synergies: [
    {
      hero: "lion",
      why: "Hex holds them while you hit.",
    },
    {
      hero: "marci",
      why: "Bodyguard and Fury Swipes kill fast.",
    },
  ],
  scenarios: [
    {
      id: "ursa-roshan",
      title: "Early Roshan",
      situation: "16:00. You have Battle Fury. The enemy is busy at your top lane.",
      takeaway: "Fury Swipes kills Roshan fast. Take it early while the enemy is far away.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Enemy is top",
          text: "Four enemies push your top lane.",
          tokens: [
            {
              id: "ur",
              kind: "ally",
              at: [60, 70],
              hero: "ursa",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [16, 32],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [18, 30],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [17, 35],
            },
          ],
        },
        {
          title: "Go to Roshan",
          text: "Walk to the bottom Roshan pit.",
          tokens: [
            {
              id: "ur",
              kind: "ally",
              at: "roshBot",
              hero: "ursa",
            },
          ],
          arrows: [
            {
              from: [60, 70],
              to: "roshBot",
            },
          ],
          focus: "roshBot",
        },
        {
          title: "Aegis",
          text: "Fury Swipes kills Roshan fast. Take the Aegis.",
          focus: "roshBot",
        },
      ],
    },
  ],
};

export default hero;
