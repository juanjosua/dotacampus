import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "silencer",
  role: "pos5",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who stops spells. Arcane Curse hurts enemies over time and lasts longer when they cast, Glaives of Wisdom add damage to your attacks based on your intelligence, Last Word silences a hero who casts near you, and Global Silence silences every enemy on the map.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads",
      why: "The most common first boots in public games.",
    },
    {
      at: "Mid game",
      what: "Force Staff and Glimmer Cape",
      why: "Common items to save yourself and allies.",
    },
    {
      at: "Late game",
      what: "Refresher Orb",
      why: "Common to cast Global Silence twice.",
    },
  ],
  teamfight: {
    target: "Their whole team: Global Silence stops every spell at once.",
    position: "Behind your team, out of their reach.",
    commit: "Wait for them to start, then Global Silence so their spells fail while your team fights.",
  },
  strongAgainst: [
    {
      hero: "storm_spirit",
      why: "Silence stops his zips.",
    },
    {
      hero: "queenofpain",
      why: "Last Word and Global Silence stop her blink.",
    },
  ],
  weakAgainst: [
    {
      hero: "phantom_assassin",
      why: "Spells do little against her hits.",
    },
    {
      hero: "juggernaut",
      why: "Blade Fury ignores your silence.",
    },
  ],
  synergies: [
    {
      hero: "enigma",
      why: "Global Silence and Black Hole together win fights.",
    },
    {
      hero: "magnataur",
      why: "Silence their team after Reverse Polarity.",
    },
  ],
  scenarios: [
    {
      id: "silencer-global",
      title: "Silence the fight",
      situation: "24:00. The enemy team starts a fight at your bottom T2. Your team is close.",
      takeaway: "Global Silence stops every enemy spell for a few seconds. Cast it when they commit, so they cannot use their spells to escape or win.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They start",
          text: "Five enemies jump onto your team at the bottom T2.",
          tokens: [
            {
              id: "si",
              kind: "ally",
              at: [40, 85],
              hero: "silencer",
            },
            {
              id: "a1",
              kind: "ally",
              at: [46, 80],
              label: "1",
            },
            {
              id: "a3",
              kind: "ally",
              at: [48, 82],
              label: "3",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [50, 80],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [51, 82],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [49, 78],
            },
          ],
        },
        {
          title: "Global Silence",
          text: "Global Silence. None of them can cast.",
          focus: [50, 80],
        },
        {
          title: "Your team wins",
          text: "Your team fights while they have only their attacks.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "x",
              at: [51, 82],
            },
          ],
          arrows: [
            {
              from: [46, 80],
              to: [50, 80],
              tone: "ally",
            },
          ],
          focus: [50, 80],
        },
      ],
    },
  ],
};

export default hero;
