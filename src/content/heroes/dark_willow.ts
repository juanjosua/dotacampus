import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "dark_willow",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tricky roaming support. Bramble Maze fills an area with roots, Shadow Realm hides you from attacks and charges a big hit, Cursed Crown stuns everyone near the target after a short delay, and Terrorize makes enemies run away in fear.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Shadow Realm",
      why: "Hit hard from safety; enemies cannot attack you.",
    },
    {
      at: "~11 min",
      what: "Tranquil Boots",
      why: "Pros buy them: speed and health to roam all game.",
    },
    {
      at: "~18 min",
      what: "Essence Distiller",
      why: "Pros buy it for mana so you can cast every fight.",
    },
  ],
  teamfight: {
    target: "Enemies standing in a narrow space: Bramble Maze and Cursed Crown catch several.",
    position: "At the side of the fight, ready to enter Shadow Realm.",
    commit: "Cursed Crown the group, Bramble Maze where they run, Terrorize if they dive your carry.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Shadow Realm lets you reach him without being shot.",
    },
    {
      hero: "drow_ranger",
      why: "Bramble Maze roots her in place.",
    },
  ],
  weakAgainst: [
    {
      hero: "faceless_void",
      why: "Chronosphere catches you outside Shadow Realm.",
    },
    {
      hero: "spirit_breaker",
      why: "Charge finds you when you roam alone.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Cursed Crown and Bramble Maze on a group held by Reverse Polarity.",
    },
    {
      hero: "sniper",
      why: "Your roots hold them in his range.",
    },
  ],
  scenarios: [
    {
      id: "willow-crown-maze",
      title: "Crown, then Maze",
      situation: "16:00. Three enemies walk together through the bottom river.",
      takeaway: "Cursed Crown stuns after a delay. Cast it first, then put Bramble Maze where they will run when they see it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They walk close",
          text: "Three enemies walk together.",
          tokens: [
            {
              id: "dw",
              kind: "ally",
              at: [58, 72],
              hero: "dark_willow",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [63, 64],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [65, 63],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [64, 62],
            },
          ],
        },
        {
          title: "Crown the middle",
          text: "Cursed Crown on the hero in the middle.",
          arrows: [
            {
              from: [58, 72],
              to: [64, 63],
            },
          ],
          focus: [64, 63],
        },
        {
          title: "Maze the escape",
          text: "Bramble Maze on their way out. Your team arrives.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [56, 70],
              label: "1",
            },
            {
              id: "a3",
              kind: "ally",
              at: [60, 74],
              label: "3",
            },
          ],
          arrows: [
            {
              from: [58, 72],
              to: [66, 60],
            },
          ],
          focus: [65, 61],
        },
      ],
    },
  ],
};

export default hero;
