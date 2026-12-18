import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "dawnbreaker",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hammer warrior who joins any fight on the map. Starbreaker spins and stuns, Celestial Hammer throws your hammer and leaves a burning path, Luminosity heals allies with your attacks, and Solar Guardian flies you to any ally on the map.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Starbreaker",
      why: "Strong trades in lane.",
    },
    {
      at: "Level 6",
      what: "Solar Guardian",
      why: "Fly to any ally on the map and stun on landing.",
    },
    {
      at: "~9 min",
      what: "Phase Boots",
      why: "Pros buy them first: you reach fights quickly.",
    },
  ],
  teamfight: {
    target: "Any fight on the map: Solar Guardian takes you there.",
    position: "At the front.",
    commit: "Solar Guardian into the fight, Starbreaker the enemies.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Starbreaker hits all his illusions.",
    },
    {
      hero: "sniper",
      why: "Celestial Hammer brings you to him.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break stops your spells.",
    },
    {
      hero: "viper",
      why: "Nethertoxin and slows stop you reaching fights.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Your landing holds them for Death Ward.",
    },
    {
      hero: "magnataur",
      why: "Reverse Polarity then Solar Guardian.",
    },
  ],
  scenarios: [
    {
      id: "db-global-save",
      title: "Fly to save an ally",
      situation: "15:00. Your bottom lane is ganked. You are in the top lane.",
      takeaway: "Solar Guardian flies you to an ally anywhere. Use it to save them or turn the gank.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Your ally is ganked",
          text: "Two enemies gank your bottom lane.",
          tokens: [
            {
              id: "db",
              kind: "ally",
              at: [16, 30],
              hero: "dawnbreaker",
            },
            {
              id: "a1",
              kind: "ally",
              at: [76, 81],
              label: "1",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [79, 78],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [73, 78],
            },
          ],
        },
        {
          title: "Fly in",
          text: "Solar Guardian next to your ally. Starbreaker the gankers.",
          tokens: [
            {
              id: "db",
              kind: "ally",
              at: [76, 79],
              hero: "dawnbreaker",
            },
          ],
          arrows: [
            {
              from: [16, 30],
              to: [76, 79],
            },
          ],
          focus: [76, 79],
        },
      ],
    },
  ],
};

export default hero;
