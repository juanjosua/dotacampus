import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "tidehunter",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tanky initiator who wins fights with one spell. Gush slows and lowers armor, Kraken Shell blocks damage, Anchor Smash hits everyone around you, and Ravage stuns every enemy around you.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Phase Boots",
      why: "Pros buy them first: you reach fights quickly.",
    },
    {
      at: "~14 min",
      what: "Consecrated Wraps",
      why: "Pros buy them early in 7.42: more staying power in fights.",
    },
    {
      at: "~21 min",
      what: "Blink Dagger",
      why: "Blink and Ravage: you start every fight.",
    },
  ],
  teamfight: {
    target: "Everyone: Ravage hits a big area.",
    position: "Close to the enemy, with Blink ready.",
    commit: "Blink, Ravage, then Anchor Smash and Gush the closest enemies.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Anchor Smash and Ravage clear illusions.",
    },
    {
      hero: "sniper",
      why: "Blink and Ravage reach him.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops you before Ravage.",
    },
    {
      hero: "viper",
      why: "Nethertoxin breaks your Kraken Shell.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Ravage and Reverse Polarity: a long chain of stuns.",
    },
    {
      hero: "witch_doctor",
      why: "Ravage holds them in Death Ward.",
    },
  ],
  scenarios: [
    {
      id: "tide-blink-ravage",
      title: "Blink and Ravage",
      situation: "21:00. The enemy team stands together near the top Roshan pit.",
      takeaway: "Ravage hits everyone around you. Land in the middle of the group, not at the edge.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Get close",
          text: "Wait in the fog until they group up.",
          tokens: [
            {
              id: "th",
              kind: "ally",
              at: [37, 43],
              hero: "tidehunter",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [31, 38],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [33, 36],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [32, 40],
            },
          ],
        },
        {
          title: "Blink in",
          text: "Blink to the middle and Ravage. Everyone is stunned.",
          tokens: [
            {
              id: "th",
              kind: "ally",
              at: [32, 38],
              hero: "tidehunter",
            },
          ],
          arrows: [
            {
              from: [37, 43],
              to: [32, 38],
            },
          ],
          focus: [32, 38],
        },
      ],
    },
  ],
};

export default hero;
