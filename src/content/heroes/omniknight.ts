import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "omniknight",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A holy knight who protects his team. Purification heals an ally and damages enemies around them, Repel protects an ally from magic and heals them, Hammer of Purity makes your attacks hurt more, and Guardian Angel makes your team immune to physical damage.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Purification",
      why: "Heal yourself or a teammate and hurt every enemy near them.",
    },
    {
      at: "~7 min",
      what: "Phase Boots",
      why: "Pros buy them first: stay next to the ally you must protect.",
    },
    {
      at: "~24 min",
      what: "Blink Dagger",
      why: "Blink into a fight and save the ally under attack.",
    },
  ],
  teamfight: {
    target: "The ally the enemy is focusing.",
    position: "Next to your carry, in the middle of the fight.",
    commit: "Repel the ally hit by spells, Purification whoever is low, Guardian Angel when the enemy dives your team.",
  },
  strongAgainst: [
    {
      hero: "juggernaut",
      why: "Guardian Angel stops Omnislash's damage.",
    },
    {
      hero: "phantom_assassin",
      why: "Her damage is physical: Guardian Angel stops it.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break leaves you without spells.",
    },
    {
      hero: "lion",
      why: "Hex and Finger kill you before you can heal.",
    },
  ],
  synergies: [
    {
      hero: "sven",
      why: "Your heals and Guardian Angel keep him alive in the middle of fights.",
    },
    {
      hero: "luna",
      why: "You protect her while she fights at range.",
    },
  ],
  scenarios: [
    {
      id: "omni-repel-the-carry",
      title: "Repel your carry",
      situation: "25:00. The enemy casts disables on your carry in the middle of a fight near your mid tower.",
      takeaway: "Repel protects one ally from magic. Use it on the hero the enemy needs to disable, before their next spell.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Your carry is the target",
          text: "Their supports walk in to disable your carry.",
          tokens: [
            {
              id: "om",
              kind: "ally",
              at: [41, 57],
              hero: "omniknight",
            },
            {
              id: "a1",
              kind: "ally",
              at: [44, 54],
              label: "1",
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [47, 51],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [46, 49],
            },
          ],
        },
        {
          title: "Repel and heal",
          text: "Repel your carry before the next spell. Purification next to the supports hurts them too.",
          arrows: [
            {
              from: [41, 57],
              to: [44, 54],
            },
          ],
          focus: [44, 54],
        },
      ],
    },
  ],
};

export default hero;
