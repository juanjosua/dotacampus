import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "lich",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who harasses in lane and wins big fights. Frost Blast damages and slows, Frost Shield protects an ally, Sinister Gaze pulls an enemy towards you, and Chain Frost bounces between enemies again and again.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Frost Blast",
      why: "Strong harass that wins your lane.",
    },
    {
      at: "Level 6",
      what: "Chain Frost",
      why: "Bounces between enemies who stand close together.",
    },
    {
      at: "~9 min",
      what: "Tranquil Boots",
      why: "Pros buy them first: speed and health to move around.",
    },
  ],
  teamfight: {
    target: "Enemies standing close together: Chain Frost bounces between them.",
    position: "Behind your team.",
    commit: "Chain Frost the enemy group early; Frost Shield the ally being focused.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Chain Frost bounces off his illusions.",
    },
    {
      hero: "sniper",
      why: "Gaze pulls him out of position.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break and Mana Void punish you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Grouped enemies take every Chain Frost bounce.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them for Chain Frost.",
    },
  ],
  scenarios: [
    {
      id: "lich-chain-the-group",
      title: "Chain Frost on a group",
      situation: "20:00. The enemy team pushes your bottom tier-one tower.",
      takeaway: "Chain Frost bounces only between enemies close together. Cast it when they group up.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They push together",
          text: "They stand close under your tower.",
          tokens: [
            {
              id: "li",
              kind: "ally",
              at: [68, 84],
              hero: "lich",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [74, 80],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [75, 81.5],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [76, 79],
            },
          ],
        },
        {
          title: "Cast it now",
          text: "Chain Frost the middle enemy. It bounces between all three.",
          arrows: [
            {
              from: [68, 84],
              to: [75, 81],
            },
          ],
          focus: [75, 81],
        },
      ],
    },
  ],
};

export default hero;
