import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "ember_spirit",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A fast midlaner who strikes in many places. Searing Chains roots enemies, Sleight of Fist hits every enemy in an area, Flame Guard blocks magic damage, and Fire Remnant leaves copies you can jump to.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Sleight of Fist",
      why: "Fast trades and farm.",
    },
    {
      at: "~8 min",
      what: "Phase Boots",
      why: "Pros buy them first: more speed between remnants.",
    },
    {
      at: "~17 min",
      what: "Mage Slayer",
      why: "Pros buy it: enemy spells hurt less.",
    },
  ],
  teamfight: {
    target: "Groups: Sleight of Fist hits them all.",
    position: "At the edge, ready to jump with remnants.",
    commit: "Remnant in, Sleight of Fist, Chains, then remnant out.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Sleight of Fist hits every illusion at once.",
    },
    {
      hero: "sniper",
      why: "A remnant lands next to him; he cannot run.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex catches you before you can jump to a remnant.",
    },
    {
      hero: "antimage",
      why: "Mana Break empties the mana you need for remnants.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for one big Sleight of Fist.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while you chain and slash.",
    },
  ],
  scenarios: [
    {
      id: "ember-remnant-out",
      title: "Always keep a remnant to escape",
      situation: "20:00. You jump into the enemy team.",
      takeaway: "Fire Remnant is your escape. Leave one behind before you jump in.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Leave a remnant",
          text: "Place a remnant near your team before you jump.",
          tokens: [
            {
              id: "em",
              kind: "ally",
              at: [46, 52],
              hero: "ember_spirit",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [52, 46],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [53, 45],
            },
          ],
        },
        {
          title: "Jump back",
          text: "Sleight of Fist and Searing Chains, then jump back to the remnant before their stuns land.",
          tokens: [
            {
              id: "em",
              kind: "ally",
              at: [46, 52],
              hero: "ember_spirit",
            },
          ],
          arrows: [
            {
              from: [52, 46],
              to: [46, 52],
            },
          ],
          focus: [46, 52],
        },
      ],
    },
  ],
};

export default hero;
