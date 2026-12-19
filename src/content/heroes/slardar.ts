import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "slardar",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An offlaner who starts fights and breaks armor. Guardian Sprint makes you very fast, Slithereen Crush stuns everyone near you, Bash of the Deep stuns a hero after a few hits, and Corrosive Haze lowers armor and shows the target on the map.",
  curve: {
    early: 3,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Power Treads",
      why: "Pros buy them for attack speed and stats.",
    },
    {
      at: "~13 min",
      what: "Blink Dagger",
      why: "Pros buy it early to start fights with Crush.",
    },
    {
      at: "~25 min",
      what: "Black King Bar",
      why: "Pros buy it so you can stay in fights.",
    },
  ],
  teamfight: {
    target: "Their carry: Corrosive Haze makes them easy to kill.",
    position: "In fog, close enough to blink in.",
    commit: "Blink in, Slithereen Crush the group, Corrosive Haze their carry, and hit until Bash stuns them.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Corrosive Haze shows the real one.",
    },
    {
      hero: "riki",
      why: "Haze keeps him visible.",
    },
  ],
  weakAgainst: [
    {
      hero: "venomancer",
      why: "His slows keep you from reaching anyone.",
    },
    {
      hero: "viper",
      why: "Break stops your Bash.",
    },
  ],
  synergies: [
    {
      hero: "sven",
      why: "Haze and his damage kill heroes fast.",
    },
    {
      hero: "lion",
      why: "Two stuns in a row.",
    },
  ],
  scenarios: [
    {
      id: "slardar-blink-crush",
      title: "Blink and Crush",
      situation: "18:00. Four enemies push your bottom T1 close together.",
      takeaway: "Slithereen Crush hits everyone near you. Blink into the middle of the group so it catches the most.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They group up",
          text: "Four enemies hit your bottom T1 together.",
          tokens: [
            {
              id: "sl",
              kind: "ally",
              at: [64, 72],
              hero: "slardar",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [74, 81],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [76, 79],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [75, 83],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [77, 82],
            },
          ],
        },
        {
          title: "Blink in",
          text: "Blink into the middle and Slithereen Crush.",
          tokens: [
            {
              id: "sl",
              kind: "ally",
              at: [75.5, 81],
              hero: "slardar",
            },
          ],
          arrows: [
            {
              from: [64, 72],
              to: [75.5, 81],
            },
          ],
          focus: [75.5, 81],
        },
        {
          title: "Haze the carry",
          text: "Corrosive Haze their carry. Your team hits it.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [72, 80],
              label: "1",
            },
            {
              id: "a4",
              kind: "ally",
              at: [74, 77],
              label: "4",
            },
          ],
          focus: [74, 81],
        },
      ],
    },
  ],
};

export default hero;
