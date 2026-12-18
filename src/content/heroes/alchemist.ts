import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "alchemist",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who farms faster than anyone. Acid Spray lowers enemy armor in an area, Unstable Concoction stuns longer the longer you hold it, Corrosive Weaponry slows enemies you hit, and Chemical Rage makes you fast and heals you quickly.",
  curve: {
    early: 3,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Magic Wand",
      why: "Pros buy it and then go straight to their big item.",
    },
    {
      at: "~14 min",
      what: "Radiance",
      why: "Your jungle farm explodes and your Acid Spray hurts more.",
    },
    {
      at: "~17 min",
      what: "Blink Dagger",
      why: "Blink in with a full Concoction and stun the target.",
    },
  ],
  teamfight: {
    target: "The hero closest to you; your Rage keeps you alive while you hit.",
    position: "In front, after the enemy's stuns are used.",
    commit: "Throw Concoction, Rage, and walk into them.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Acid Spray and Radiance burn his illusions.",
    },
    {
      hero: "sniper",
      why: "You run at him in Rage.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He farms as fast and his Mana Break hurts.",
    },
    {
      hero: "viper",
      why: "Nethertoxin and slows stop your Rage.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them in your Acid Spray.",
    },
    {
      hero: "dazzle",
      why: "Grave keeps you alive in fights.",
    },
  ],
  scenarios: [
    {
      id: "alch-concoction-timing",
      title: "Hold Concoction for the full stun",
      situation: "9:00. An enemy support walks into your jungle alone.",
      takeaway: "Concoction stuns longest just before it explodes. Start it early, walk up, and throw at the last moment.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Start brewing",
          text: "Start Unstable Concoction while you walk towards them.",
          tokens: [
            {
              id: "al",
              kind: "ally",
              at: [60, 74],
              hero: "alchemist",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [55, 68],
            },
          ],
        },
        {
          title: "Throw late",
          text: "Throw just before the timer runs out. The long stun lets you kill them.",
          tokens: [
            {
              id: "al",
              kind: "ally",
              at: [57, 70],
              hero: "alchemist",
            },
          ],
          arrows: [
            {
              from: [57, 70],
              to: [55, 68],
            },
          ],
          focus: [55, 68],
        },
      ],
    },
  ],
};

export default hero;
