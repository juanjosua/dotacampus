import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "batrider",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A flying initiator who drags heroes away. Sticky Napalm slows and adds damage, Flamebreak knocks back and burns, Firefly flies over trees leaving fire, and Flaming Lasso drags one enemy behind you.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Sticky Napalm",
      why: "Strong harass and farm.",
    },
    {
      at: "~7 min",
      what: "Tranquil Boots",
      why: "Pros buy them first: speed and health to roam.",
    },
    {
      at: "~15 min",
      what: "Blink Dagger",
      why: "Blink, Lasso, drag them to your team.",
    },
  ],
  teamfight: {
    target: "The enemy carry or support at the back: Lasso them out.",
    position: "At the edge, with Blink ready.",
    commit: "Blink, Lasso, fly back to your team.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Lasso pulls him away.",
    },
    {
      hero: "crystal_maiden",
      why: "Lasso drags her to your team.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex stops you before you Lasso.",
    },
    {
      hero: "bane",
      why: "Fiend's Grip stops you mid-drag.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Lasso a hero right after Reverse Polarity.",
    },
    {
      hero: "witch_doctor",
      why: "Drag your target into Death Ward.",
    },
  ],
  scenarios: [
    {
      id: "bat-lasso-drag",
      title: "Lasso and drag",
      situation: "18:00. The enemy carry farms near their top tier-one tower.",
      takeaway: "Flaming Lasso drags one hero behind you. Pull them to your team.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Blink in",
          text: "Blink next to the carry.",
          tokens: [
            {
              id: "bt",
              kind: "ally",
              at: [25, 26],
              hero: "batrider",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [24, 20],
            },
          ],
          arrows: [
            {
              from: [25, 26],
              to: [24, 21],
            },
          ],
        },
        {
          title: "Drag them home",
          text: "Lasso and fly towards your team.",
          tokens: [
            {
              id: "bt",
              kind: "ally",
              at: [18, 32],
              hero: "batrider",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [19, 30],
            },
            {
              id: "a1",
              kind: "ally",
              at: [17, 35],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [24, 21],
              to: [18, 32],
            },
          ],
          focus: [18, 32],
        },
      ],
    },
  ],
};

export default hero;
