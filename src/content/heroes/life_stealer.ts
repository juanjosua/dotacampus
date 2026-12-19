import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "life_stealer",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who eats through big heroes. Rage makes you immune to debuffs and faster, Open Wounds slows a hero and lets your team heal by hitting them, Feast makes each hit take and heal a share of the target's max health, and Infest hides you inside a unit until you burst out.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Phase Boots",
      why: "Pros buy them first to reach heroes.",
    },
    {
      at: "~17 min",
      what: "Radiance",
      why: "Pros buy it to farm faster and burn heroes near you.",
    },
    {
      at: "~20 min",
      what: "Armlet of Mordiggian",
      why: "Pros buy it for damage and health in fights.",
    },
  ],
  teamfight: {
    target: "Their tank or the hero with the most health.",
    position: "Inside an ally with Infest, then out next to the target.",
    commit: "Infest an ally who walks in, burst out next to their front line, Rage, and Open Wounds the target.",
  },
  strongAgainst: [
    {
      hero: "centaur",
      why: "Feast eats his big health.",
    },
    {
      hero: "pudge",
      why: "Feast takes a share of his huge health pool.",
    },
  ],
  weakAgainst: [
    {
      hero: "winter_wyvern",
      why: "Winter's Curse makes your team hit you.",
    },
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your healing.",
    },
  ],
  synergies: [
    {
      hero: "spirit_breaker",
      why: "Infest him and arrive with his Charge.",
    },
    {
      hero: "wisp",
      why: "Two heroes who heal through long fights.",
    },
  ],
  scenarios: [
    {
      id: "ls-infest-charge",
      title: "Ride in with Infest",
      situation: "20:00. Your offlaner will blink into the enemy in the Dire jungle. You are behind them.",
      takeaway: "Infest lets you arrive inside an ally. Choose the ally who starts the fight, then burst out where the enemy stands.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Wait behind",
          text: "Your offlaner gets ready to blink in.",
          tokens: [
            {
              id: "ls",
              kind: "ally",
              at: [44, 40],
              hero: "life_stealer",
            },
            {
              id: "a3",
              kind: "ally",
              at: [45, 38],
              label: "3",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [54, 33],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [56, 31],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [52, 30],
            },
          ],
        },
        {
          title: "Infest your offlaner",
          text: "Infest your offlaner. You disappear inside them.",
          arrows: [
            {
              from: [44, 40],
              to: [45, 38],
              tone: "ally",
            },
          ],
          focus: [45, 38],
        },
        {
          title: "Burst out",
          text: "They blink in; you burst out next to the enemy, Rage, and hit.",
          tokens: [
            {
              id: "a3",
              kind: "ally",
              at: [53, 32],
              label: "3",
            },
            {
              id: "ls",
              kind: "ally",
              at: [54, 34],
              hero: "life_stealer",
            },
          ],
          arrows: [
            {
              from: [45, 38],
              to: [53, 32],
              tone: "ally",
            },
          ],
          focus: [54, 33],
        },
      ],
    },
  ],
};

export default hero;
