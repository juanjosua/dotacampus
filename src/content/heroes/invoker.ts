import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "invoker",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mage with ten spells made from three elements. Quas, Wex and Exort are orbs you combine and Invoke into spells like Cold Snap, Ghost Walk, Tornado, EMP, Alacrity, Chaos Meteor, Sun Strike, Forge Spirit, Ice Wall and Deafening Blast.",
  curve: {
    early: 4,
    mid: 5,
    late: 5,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Exort",
      why: "Pros level Exort first: Forge Spirits and Sun Strike for damage.",
    },
    {
      at: "~11 min",
      what: "Meteor Hammer",
      why: "Pros rush it: more damage on heroes and buildings.",
    },
    {
      at: "~22 min",
      what: "Black King Bar",
      why: "Combo in the middle of fights without being stunned.",
    },
  ],
  teamfight: {
    target: "Groups: Tornado plus Chaos Meteor and Deafening Blast hit many enemies.",
    position: "At the edge, with Tornado ready.",
    commit: "Tornado the group, then Chaos Meteor and Deafening Blast where they land.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Tornado and Sun Strike reach him.",
    },
    {
      hero: "phantom_lancer",
      why: "Chaos Meteor and Deafening Blast hit his illusions.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break and Mana Void punish you.",
    },
    {
      hero: "puck",
      why: "He dodges your combo and silences you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Chaos Meteor.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them in your combo.",
    },
  ],
  scenarios: [
    {
      id: "invoker-sun-strike-global",
      title: "Sun Strike a running hero",
      situation: "12:00. An enemy hero runs from a fight in the bottom lane with low health.",
      takeaway: "Sun Strike hits anywhere on the map. Aim where they will be, not where they are.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Watch the run",
          text: "The enemy flees along the lane towards their tower.",
          tokens: [
            {
              id: "in",
              kind: "ally",
              at: [44, 52],
              hero: "invoker",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [80.5, 70],
            },
          ],
          arrows: [
            {
              from: [80.5, 74],
              to: [80.5, 70],
              tone: "enemy",
            },
          ],
        },
        {
          title: "Aim ahead",
          text: "Sun Strike slightly in front of them. It lands as they walk in.",
          tokens: [
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [80.5, 66],
            },
          ],
          arrows: [
            {
              from: [44, 52],
              to: [80.5, 66],
            },
          ],
          focus: [80.5, 66],
        },
      ],
    },
  ],
};

export default hero;
