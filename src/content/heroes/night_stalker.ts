import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "night_stalker",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hunter who rules the night. Void slows and stuns more at night, Crippling Fear silences enemies around you, Midnight Feast makes you hit harder and faster at night, and Dark Ascension flies you over trees and turns day into night.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "~7 min",
      what: "Phase Boots",
      why: "Pros buy them first: chase anyone at night.",
    },
    {
      at: "Level 6",
      what: "Dark Ascension",
      why: "Turn day to night and fly over trees to catch anyone.",
    },
    {
      at: "~17 min",
      what: "Blink Dagger",
      why: "Blink in, silence, and kill before they can react.",
    },
  ],
  teamfight: {
    target: "Supports and spellcasters; Crippling Fear silences them.",
    position: "At the edge, especially at night.",
    commit: "Dark Ascension, fly in, Crippling Fear and Void the target.",
  },
  strongAgainst: [
    {
      hero: "puck",
      why: "Silence stops his Phase Shift and Orb.",
    },
    {
      hero: "storm_spirit",
      why: "Silence stops his Ball Lightning.",
    },
  ],
  weakAgainst: [
    {
      hero: "viper",
      why: "His slows and poison beat you in long fights.",
    },
    {
      hero: "antimage",
      why: "He out-farms you late.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Silence the group after Reverse Polarity.",
    },
    {
      hero: "witch_doctor",
      why: "Silenced heroes cannot stop Death Ward.",
    },
  ],
  scenarios: [
    {
      id: "ns-hunt-at-night",
      title: "Hunt at night",
      situation: "11:00. Night begins. The enemy support stands alone in their jungle.",
      takeaway: "Night Stalker is strongest at night. Plan your kills for night time.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Night falls",
          text: "You are faster and see further. Walk into their jungle.",
          tokens: [
            {
              id: "ns",
              kind: "ally",
              at: [48, 42],
              hero: "night_stalker",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [55, 32],
            },
          ],
        },
        {
          title: "Void and Fear",
          text: "Void slows them, Crippling Fear silences. Kill them before day comes.",
          tokens: [
            {
              id: "ns",
              kind: "ally",
              at: [54, 34],
              hero: "night_stalker",
            },
          ],
          arrows: [
            {
              from: [48, 42],
              to: [54, 34],
            },
          ],
          focus: [55, 32],
        },
      ],
    },
  ],
};

export default hero;
