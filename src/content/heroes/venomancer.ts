import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "venomancer",
  role: "pos4",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who poisons everything. Venomous Gale slows and poisons heroes in a line, Poison Sting adds poison to your attacks, Plague Ward places small wards that attack enemies, and Noxious Plague poisons a hero and spreads the damage to enemies near them.",
  curve: {
    early: 4,
    mid: 3,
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
      what: "Spirit Vessel",
      why: "Common to stop enemy healing.",
    },
    {
      at: "Mid game",
      what: "Force Staff and Glimmer Cape",
      why: "Common items to save yourself and allies.",
    },
  ],
  teamfight: {
    target: "Their group: Noxious Plague spreads to everyone near the target.",
    position: "Behind your team, close enough to cast.",
    commit: "Gale the group, Noxious Plague the hero in the middle, and drop wards where they run.",
  },
  strongAgainst: [
    {
      hero: "huskar",
      why: "Spirit Vessel and poison stop his healing.",
    },
    {
      hero: "templar_assassin",
      why: "Poison breaks Refraction.",
    },
  ],
  weakAgainst: [
    {
      hero: "life_stealer",
      why: "Rage removes your poison.",
    },
    {
      hero: "juggernaut",
      why: "Blade Fury ignores your spells.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Plague.",
    },
    {
      hero: "enigma",
      why: "Black Hole groups them for Plague.",
    },
  ],
  scenarios: [
    {
      id: "veno-ward-lane",
      title: "Wards in lane",
      situation: "3:00. The enemy support walks into your lane to harass your carry.",
      takeaway: "Plague Wards slow and hurt heroes who stand near them. Drop wards where the enemy wants to stand.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They harass",
          text: "The enemy support walks up to hit your carry.",
          tokens: [
            {
              id: "vn",
              kind: "ally",
              at: [70, 82],
              hero: "venomancer",
            },
            {
              id: "a1",
              kind: "ally",
              at: [68, 80],
              label: "1",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [64, 79],
            },
          ],
        },
        {
          title: "Drop wards",
          text: "Drop Plague Wards next to them.",
          tokens: [
            {
              id: "w1",
              kind: "ward",
              at: [65, 80],
            },
          ],
          arrows: [
            {
              from: [70, 82],
              to: [65, 80],
              tone: "ally",
            },
          ],
          focus: [65, 80],
        },
        {
          title: "They leave",
          text: "The wards slow and poison them. They walk back.",
          tokens: [
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [60, 79],
            },
          ],
          arrows: [
            {
              from: [64, 79],
              to: [60, 79],
              tone: "enemy",
            },
          ],
          focus: [60, 79],
        },
      ],
    },
  ],
};

export default hero;
