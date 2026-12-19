import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "leshrac",
  role: "pos2",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mid hero who burns everything around him. Split Earth stuns an area after a short delay, Diabolic Edict blasts buildings and heroes near you, Lightning Storm jumps between enemies and slows them, Nihilism disarms and dispels enemies near you, and Pulse Nova hurts everyone around you while it drains your mana.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Lightning Storm",
      why: "Push the wave and harass at once.",
    },
    {
      at: "Early game",
      what: "Arcane Boots and Blink Dagger",
      why: "The most common first items.",
    },
    {
      at: "Mid game",
      what: "Kaya and Sange",
      why: "Common for more mana and health so Pulse Nova stays on.",
    },
  ],
  teamfight: {
    target: "The group: Pulse Nova hurts everyone near you.",
    position: "Right in the middle of the enemy after a blink.",
    commit: "Blink in, Split Earth, turn on Pulse Nova, and walk where the most enemies stand.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Pulse Nova and Lightning Storm hit all his images.",
    },
    {
      hero: "meepo",
      why: "Pulse Nova hurts every Meepo near you.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break burns the mana Pulse Nova needs.",
    },
    {
      hero: "silencer",
      why: "Global Silence stops your spells.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity holds them in your Pulse Nova.",
    },
    {
      hero: "dark_seer",
      why: "Vacuum pulls them into your Split Earth.",
    },
  ],
  scenarios: [
    {
      id: "lesh-edict-push",
      title: "Edict a tower",
      situation: "17:00. The enemy mid T1 has no heroes near it.",
      takeaway: "Diabolic Edict hits buildings hard when no other enemies are near. Take towers while their heroes are elsewhere.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "An empty tower",
          text: "Their mid tower stands alone.",
          tokens: [
            {
              id: "le",
              kind: "ally",
              at: [48, 50],
              hero: "leshrac",
            },
            {
              id: "c1",
              kind: "allyCreeps",
              at: [50, 48],
            },
          ],
        },
        {
          title: "Walk in and Edict",
          text: "Walk to the tower with your wave and cast Diabolic Edict.",
          tokens: [
            {
              id: "le",
              kind: "ally",
              at: [51, 46],
              hero: "leshrac",
            },
          ],
          arrows: [
            {
              from: [48, 50],
              to: [51, 46],
            },
          ],
          focus: "direMidT1",
        },
        {
          title: "It falls",
          text: "The tower falls fast. Walk back before they come.",
          tokens: [
            {
              id: "le",
              kind: "ally",
              at: [46, 51],
              hero: "leshrac",
            },
          ],
          arrows: [
            {
              from: [51, 46],
              to: [46, 51],
            },
          ],
          focus: "direMidT1",
        },
      ],
    },
  ],
};

export default hero;
