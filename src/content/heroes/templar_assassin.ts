import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "templar_assassin",
  role: "pos2",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mid who kills fast and blocks damage. Refraction blocks a number of damage hits and adds damage to your attacks, Meld makes you invisible until you attack and lowers the target's armor, Psi Blades hit enemies behind your target, and Psionic Trap places traps that slow enemies when you spring them.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads and Falcon Blade",
      why: "The most common first items in public games.",
    },
    {
      at: "Mid game",
      what: "Desolator",
      why: "Common to kill heroes and towers fast.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so you can fight through spells.",
    },
  ],
  teamfight: {
    target: "A support or carry you can burst before they react.",
    position: "At the edge of the fight, near a trap.",
    commit: "Refraction, walk in, Meld, and hit one hero; spring a trap if they run.",
  },
  strongAgainst: [
    {
      hero: "pudge",
      why: "Refraction blocks his Rot ticks and you kill him.",
    },
    {
      hero: "lina",
      why: "Refraction blocks her burst.",
    },
  ],
  weakAgainst: [
    {
      hero: "bristleback",
      why: "His quills break Refraction.",
    },
    {
      hero: "venomancer",
      why: "His poison breaks Refraction quickly.",
    },
  ],
  synergies: [
    {
      hero: "lion",
      why: "Hex holds them for your hits.",
    },
    {
      hero: "bane",
      why: "Fiend's Grip holds them for Meld.",
    },
  ],
  scenarios: [
    {
      id: "ta-trap-rune",
      title: "Trap the rune",
      situation: "6:00. The rune is about to appear at the top rune. The enemy mid will come.",
      takeaway: "Psionic Trap shows enemies and slows them when you spring it. Place traps where they will walk.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Before the rune",
          text: "Put a trap next to the top rune.",
          tokens: [
            {
              id: "ta",
              kind: "ally",
              at: [42, 50],
              hero: "templar_assassin",
            },
            {
              id: "t",
              kind: "ward",
              at: [40, 43],
            },
          ],
          arrows: [
            {
              from: [42, 50],
              to: [40, 43],
              tone: "ally",
            },
          ],
          focus: [40, 43],
        },
        {
          title: "They come",
          text: "The enemy mid walks to the rune.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [41, 42],
            },
          ],
          focus: [41, 42],
        },
        {
          title: "Spring and hit",
          text: "Spring the trap to slow them, then Meld and hit.",
          tokens: [
            {
              id: "ta",
              kind: "ally",
              at: [40, 44],
              hero: "templar_assassin",
            },
          ],
          arrows: [
            {
              from: [42, 50],
              to: [40, 44],
            },
          ],
          focus: [41, 42],
        },
      ],
    },
  ],
};

export default hero;
