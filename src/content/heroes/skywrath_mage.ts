import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "skywrath_mage",
  role: "pos4",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who deals huge magic damage. Arcane Bolt hurts more with your intelligence, Concussive Shot hits and slows the nearest hero, Ancient Seal silences a hero and makes them take more magic damage, and Mystic Flare deals heavy damage in a small area.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Arcane Boots",
      why: "The most common first boots in public games.",
    },
    {
      at: "Mid game",
      what: "Rod of Atos",
      why: "Common to root a hero for Mystic Flare.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to get close and burst a hero.",
    },
  ],
  teamfight: {
    target: "A support or core with little magic resistance.",
    position: "Behind your team, in range of your spells.",
    commit: "Ancient Seal the target, root them with Rod of Atos, Mystic Flare, then Arcane Bolt.",
  },
  strongAgainst: [
    {
      hero: "storm_spirit",
      why: "Seal and Flare kill him fast.",
    },
    {
      hero: "crystal_maiden",
      why: "She dies to your full combo.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Spell shield and blink stop your combo.",
    },
    {
      hero: "pudge",
      why: "Hook catches you; you have little health.",
    },
  ],
  synergies: [
    {
      hero: "lion",
      why: "Hex holds them for Mystic Flare.",
    },
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Flare.",
    },
  ],
  scenarios: [
    {
      id: "sky-flare-combo",
      title: "Seal and Flare",
      situation: "15:00. The enemy mid walks to the top rune alone.",
      takeaway: "Mystic Flare is strongest on one hero who cannot move. Seal and root first, then Flare.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Mid walks alone",
          text: "The enemy mid walks to the top rune.",
          tokens: [
            {
              id: "sk",
              kind: "ally",
              at: [35, 49],
              hero: "skywrath_mage",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [40, 43],
            },
          ],
        },
        {
          title: "Seal and root",
          text: "Ancient Seal, then Rod of Atos. They cannot move or cast.",
          arrows: [
            {
              from: [35, 49],
              to: [40, 43],
            },
          ],
          focus: [40, 43],
        },
        {
          title: "Flare",
          text: "Mystic Flare on them and Arcane Bolt. They die.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [40, 43],
            },
          ],
          focus: [40, 43],
        },
      ],
    },
  ],
};

export default hero;
