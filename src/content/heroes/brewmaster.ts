import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "brewmaster",
  role: "pos3",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A drunken fighter who splits into elements. Thunder Clap slows, Cinder Brew slows and burns, Drunken Brawler gives critical hits and evasion, and Primal Split divides you into three brewlings with their own spells.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Phase Boots",
      why: "Pros buy them first: you stay on top of enemies.",
    },
    {
      at: "~13 min",
      what: "Hand of Midas",
      why: "Pros buy it for extra gold.",
    },
    {
      at: "~21 min",
      what: "Aghanim's Scepter",
      why: "Stronger Primal Split.",
    },
  ],
  teamfight: {
    target: "A group: your brewlings stun, slow and dispel.",
    position: "At the front.",
    commit: "Primal Split in the middle, use each brewling's spells.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Thunder Clap and your Earth brewling's spells clear his illusions.",
    },
    {
      hero: "sniper",
      why: "Cinder Brew and Thunder Clap slow him while you walk up.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break empties your mana, so you cannot split when it matters.",
    },
    {
      hero: "viper",
      why: "His slows and poison hurt each brewling separately.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them; your brewlings hit all of them.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while you split in the middle.",
    },
  ],
  scenarios: [
    {
      id: "brew-split-fight",
      title: "Split in the middle",
      situation: "22:00. The enemy team stands together in the bottom river.",
      takeaway: "Primal Split turns you into three brewlings, each with its own spells. Split in the middle of the enemy, not at the edge, and use every brewling.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Get close",
          text: "Cinder Brew the group from the fog and walk in with Thunder Clap.",
          tokens: [
            {
              id: "bw",
              kind: "ally",
              at: [60, 68],
              hero: "brewmaster",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [64.5, 63],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [66, 62],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [63, 61],
            },
          ],
        },
        {
          title: "Split",
          text: "Split in the middle. The Earth brewling stuns, the Storm brewling dispels, the Fire brewling hits.",
          tokens: [
            {
              id: "bw",
              kind: "ally",
              at: [64, 63],
              hero: "brewmaster",
            },
          ],
          arrows: [
            {
              from: [60, 68],
              to: [64, 63],
            },
          ],
          focus: [64.5, 62],
        },
      ],
    },
  ],
};

export default hero;
