import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "medusa",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A late game carry who is very hard to kill. Split Shot hits several enemies at once, Mystic Snake jumps between enemies and steals mana, Gorgon's Grasp rains arrows that hit and hold enemies in a line, Mana Shield takes damage from your mana instead of your health, and Stone Gaze slows and then turns to stone everyone who looks at you.",
  curve: {
    early: 2,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads and Falcon Blade",
      why: "The most common first items in public games.",
    },
    {
      at: "Mid game",
      what: "Manta Style",
      why: "Common for more stats, mana and Split Shot images.",
    },
    {
      at: "Late game",
      what: "Butterfly and Eye of Skadi",
      why: "Common to hit harder and survive.",
    },
  ],
  teamfight: {
    target: "Everyone: Split Shot hits several heroes.",
    position: "At the back of your team, hitting from range.",
    commit: "Stand behind your team, hit with Split Shot, and Stone Gaze when they jump on you.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Split Shot clears his images.",
    },
    {
      hero: "broodmother",
      why: "Split Shot kills spiderlings.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break breaks your Mana Shield.",
    },
    {
      hero: "nyx_assassin",
      why: "Mana Burn takes your shield away.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Split Shot.",
    },
    {
      hero: "dazzle",
      why: "Shallow Grave buys you time early.",
    },
  ],
  scenarios: [
    {
      id: "medusa-gaze-dive",
      title: "Gaze the dive",
      situation: "34:00. Three enemies jump onto you at your mid T3.",
      takeaway: "Stone Gaze turns heroes to stone if they keep looking at you. Cast it when they commit to hitting you.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They dive",
          text: "Three enemies jump on you near your base.",
          tokens: [
            {
              id: "me",
              kind: "ally",
              at: "radMidT3",
              hero: "medusa",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [27, 68],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [25, 67],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [27, 72],
            },
          ],
        },
        {
          title: "Stone Gaze",
          text: "Stone Gaze now. They keep looking at you and slow down.",
          focus: "radMidT3",
        },
        {
          title: "Turn the fight",
          text: "They turn to stone; hit them with Split Shot while your team arrives.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [22, 73],
              label: "2",
            },
            {
              id: "a4",
              kind: "ally",
              at: [21, 70],
              label: "4",
            },
          ],
          focus: "radMidT3",
        },
      ],
    },
  ],
};

export default hero;
