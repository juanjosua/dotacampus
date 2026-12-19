import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "oracle",
  role: "pos5",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who bends fate to save allies. Fortune's End roots enemies and removes their buffs, Fate's Edict disarms a unit and makes it immune to magic, Purifying Flames hurts a unit hard and then heals it over time, and False Promise delays all damage and healing on an ally until it ends.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~12 min",
      what: "Arcane Boots",
      why: "Pros buy them for mana to cast often.",
    },
    {
      at: "~18 min",
      what: "Holy Locket",
      why: "Pros buy it so your heals are bigger.",
    },
    {
      at: "~24 min",
      what: "Blink Dagger",
      why: "Pros buy it to reach the ally who needs saving.",
    },
  ],
  teamfight: {
    target: "Your own carry: keep them alive.",
    position: "Behind your carry, in range but out of sight.",
    commit: "False Promise the ally they jump on, then Purifying Flames them many times before it ends.",
  },
  strongAgainst: [
    {
      hero: "lion",
      why: "Fate's Edict makes your ally immune to his Finger.",
    },
    {
      hero: "huskar",
      why: "Fortune's End removes his buffs and roots him.",
    },
  ],
  weakAgainst: [
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your heals.",
    },
    {
      hero: "spirit_breaker",
      why: "Charge catches you alone.",
    },
  ],
  synergies: [
    {
      hero: "huskar",
      why: "False Promise lets him fight at very low health.",
    },
    {
      hero: "troll_warlord",
      why: "Battle Trance and False Promise make him very hard to kill.",
    },
  ],
  scenarios: [
    {
      id: "oracle-false-promise",
      title: "Promise the carry",
      situation: "25:00. Three enemies jump on your carry in the bottom jungle. You stand behind them.",
      takeaway: "False Promise delays all the damage. Heal during it so the heals are bigger than the damage when it ends.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They jump your carry",
          text: "Three enemies jump on your carry.",
          tokens: [
            {
              id: "or",
              kind: "ally",
              at: [60, 76],
              hero: "oracle",
            },
            {
              id: "a1",
              kind: "ally",
              at: [58, 70],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [56, 67],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [61, 67],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [55, 71],
            },
          ],
        },
        {
          title: "False Promise",
          text: "False Promise your carry. Damage waits until it ends.",
          arrows: [
            {
              from: [60, 76],
              to: [58, 70],
              tone: "ally",
            },
          ],
          focus: [58, 70],
        },
        {
          title: "Heal inside",
          text: "Purifying Flames your carry many times. They walk out alive.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [62, 76],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [58, 70],
              to: [62, 76],
              tone: "ally",
            },
          ],
          focus: [62, 76],
        },
      ],
    },
  ],
};

export default hero;
