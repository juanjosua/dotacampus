import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "shredder",
  role: "pos3",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tanky offlaner built for long fights. Whirling Death damages and lowers stats, Timber Chain pulls you to a tree, Reactive Armor stacks armor and regen when hit, and Chakram is a saw blade that slows and damages.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Reactive Armor",
      why: "Extremely hard to kill in lane.",
    },
    {
      at: "~8 min",
      what: "Phase Boots",
      why: "Pros buy them first: you stay close to enemies.",
    },
    {
      at: "~17 min",
      what: "Kaya and Sange",
      why: "Your spells hurt more and you are tankier.",
    },
  ],
  teamfight: {
    target: "Strength heroes: Whirling Death steals their strength.",
    position: "In the middle of the fight, near trees.",
    commit: "Timber Chain in, Chakram, Whirling Death, and Chain out.",
  },
  strongAgainst: [
    {
      hero: "axe",
      why: "Whirling Death steals his strength.",
    },
    {
      hero: "pudge",
      why: "You out-trade him.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break stops your spells.",
    },
    {
      hero: "viper",
      why: "Nethertoxin breaks your Reactive Armor.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them in your Chakram.",
    },
    {
      hero: "dazzle",
      why: "His heals and your armor.",
    },
  ],
  scenarios: [
    {
      id: "timber-chain-escape",
      title: "Timber Chain to escape",
      situation: "12:00. Three enemies gank you in the top lane.",
      takeaway: "Timber Chain pulls you to any tree. Chain away from the enemy, not towards them.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They gank",
          text: "Three enemies come at you.",
          tokens: [
            {
              id: "ti",
              kind: "ally",
              at: [16, 30],
              hero: "shredder",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [17, 25],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [13, 28],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [19, 29],
            },
          ],
        },
        {
          title: "Chain away",
          text: "Chain to a tree towards your tower.",
          tokens: [
            {
              id: "ti",
              kind: "ally",
              at: [16, 37],
              hero: "shredder",
            },
          ],
          arrows: [
            {
              from: [16, 30],
              to: [16, 37],
            },
          ],
          focus: [16, 37],
        },
      ],
    },
  ],
};

export default hero;
