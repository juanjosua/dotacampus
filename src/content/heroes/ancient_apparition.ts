import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "ancient_apparition",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who freezes the whole map. Cold Feet stuns an enemy who does not move away, Ice Vortex slows and lowers magic resistance, Chilling Touch adds damage to your attacks, and Ice Blast flies anywhere on the map, stops healing and kills heroes below a health threshold.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Chilling Touch",
      why: "Strong harass in lane.",
    },
    {
      at: "Level 6",
      what: "Ice Blast",
      why: "Stops all healing and shatters low heroes anywhere on the map.",
    },
    {
      at: "~8 min",
      what: "Boots of Speed",
      why: "Pros buy boots first: reach fights and dodge ganks.",
    },
  ],
  teamfight: {
    target: "Heroes who heal or have lifesteal.",
    position: "Far behind your team; Ice Blast reaches anywhere.",
    commit: "Ice Blast the fight early: no one heals.",
  },
  strongAgainst: [
    {
      hero: "alchemist",
      why: "Ice Blast stops his Chemical Rage heal.",
    },
    {
      hero: "abaddon",
      why: "Ice Blast stops Borrowed Time healing.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "She jumps on you.",
    },
    {
      hero: "spirit_breaker",
      why: "Charge finds you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Ice Blast.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them for the shatter.",
    },
  ],
  scenarios: [
    {
      id: "aa-ice-blast-fight",
      title: "Ice Blast the fight",
      situation: "22:00. A big fight starts near the top Roshan pit. Their Abaddon is about to save his team.",
      takeaway: "Ice Blast stops healing. Fire it at the start of the fight so the enemy cannot heal at all.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The fight starts",
          text: "Enemies group around the pit.",
          tokens: [
            {
              id: "aa",
              kind: "ally",
              at: [36, 56],
              hero: "ancient_apparition",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [32, 37],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [33, 39],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [31, 39],
            },
          ],
        },
        {
          title: "Fire Ice Blast",
          text: "Launch Ice Blast at the group. No healing, and low heroes shatter.",
          arrows: [
            {
              from: [36, 56],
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
