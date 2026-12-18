import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "hoodwink",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A squirrel who hides in trees. Acorn Shot bounces between enemies and can plant a tree, Bushwhack throws a net that hangs enemies on nearby trees, Scurry makes you faster and dodge attacks near trees, and Sharpshooter charges a huge long-range shot.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Acorn Shot",
      why: "Strong harass in lane.",
    },
    {
      at: "Level 6",
      what: "Sharpshooter",
      why: "A long-range shot that slows and does big damage.",
    },
    {
      at: "~17 min",
      what: "Essence Distiller",
      why: "Pros buy it for mana and health.",
    },
  ],
  teamfight: {
    target: "Enemies standing near trees: Bushwhack catches them.",
    position: "In the trees at the side of the fight.",
    commit: "Acorn Shot to plant a tree if needed, Bushwhack, then Sharpshooter.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "You jump on him and Bushwhack him to a tree.",
    },
    {
      hero: "drow_ranger",
      why: "Scurry dodges her attacks.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge finds you.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Sharpshooter on a group held by Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them for Sharpshooter.",
    },
  ],
  scenarios: [
    {
      id: "hoodwink-bushwhack-tree",
      title: "Net them to a tree",
      situation: "12:00. An enemy support walks next to the trees in your jungle.",
      takeaway: "Bushwhack only stuns enemies close to a tree. Wait until they walk next to one, or plant a tree with Acorn Shot.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Wait for the tree",
          text: "The enemy walks by the trees.",
          tokens: [
            {
              id: "hw",
              kind: "ally",
              at: [56, 72],
              hero: "hoodwink",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [60, 70],
            },
          ],
        },
        {
          title: "Bushwhack",
          text: "Bushwhack them against the tree, then Acorn Shot and hit.",
          arrows: [
            {
              from: [56, 72],
              to: [60, 70],
            },
          ],
          focus: [60, 70],
        },
      ],
    },
  ],
};

export default hero;
