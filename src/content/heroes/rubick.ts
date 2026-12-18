import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "rubick",
  role: "pos4",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mage who steals enemy spells. Telekinesis lifts an enemy and drops them, Fade Bolt hits and weakens several enemies, Arcane Supremacy makes your spells stronger, and Spell Steal copies the last spell an enemy cast.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 2–3",
      what: "Telekinesis",
      why: "A stun for your lane.",
    },
    {
      at: "Level 6",
      what: "Spell Steal",
      why: "Steal the enemy's best spell and use it against them.",
    },
    {
      at: "~16 min",
      what: "Essence Distiller",
      why: "Pros buy it: mana and regen to keep casting.",
    },
  ],
  teamfight: {
    target: "The enemy with the best spell: wait for them to cast it.",
    position: "Behind your team, near the enemy who has the spell.",
    commit: "Wait for their big spell, steal it, and cast it back.",
  },
  strongAgainst: [
    {
      hero: "magnataur",
      why: "Steal Reverse Polarity.",
    },
    {
      hero: "enigma",
      why: "Steal Black Hole.",
    },
  ],
  weakAgainst: [
    {
      hero: "bloodseeker",
      why: "Rupture stops you from moving.",
    },
    {
      hero: "antimage",
      why: "Mana Break punishes you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Telekinesis plus Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Steal enemy spells after Ravage.",
    },
  ],
  scenarios: [
    {
      id: "rubick-steal-the-big-one",
      title: "Steal the big spell",
      situation: "28:00. The enemy Enigma casts Black Hole on your team.",
      takeaway: "Spell Steal copies the last spell an enemy cast. Wait for the big one, then steal it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They cast it",
          text: "Black Hole lands on your team. You stand outside.",
          tokens: [
            {
              id: "ru",
              kind: "ally",
              at: [40, 52],
              hero: "rubick",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [44, 48],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [48, 46],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [47, 44],
            },
          ],
        },
        {
          title: "Steal and cast back",
          text: "Steal Black Hole and cast it on their group.",
          arrows: [
            {
              from: [40, 52],
              to: [44, 48],
            },
            {
              from: [40, 52],
              to: [47.5, 45],
            },
          ],
          focus: [47.5, 45],
        },
      ],
    },
  ],
};

export default hero;
