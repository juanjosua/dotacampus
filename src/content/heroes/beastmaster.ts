import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "beastmaster",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An offlaner who fights with his animals. Wild Axes cut through enemies and make them take more damage, Summon Razorback gives you a boar with a slowing attack, Summon Raptors drop from the sky to root enemies, and Primal Roar stuns one hero and pushes aside everyone in the path.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Wild Axes",
      why: "Harass from range and cut trees to farm camps.",
    },
    {
      at: "~15 min",
      what: "Aghanim's Scepter",
      why: "Pros buy it early; your fights become much stronger.",
    },
    {
      at: "~23 min",
      what: "Blink Dagger",
      why: "Pros buy it to land Primal Roar on the hero who matters.",
    },
  ],
  teamfight: {
    target: "Their carry or main spell caster.",
    position: "At the edge of the fight with your boar and raptors in front.",
    commit: "Blink in, Primal Roar the key hero, Wild Axes the group, and let your animals hit.",
  },
  strongAgainst: [
    {
      hero: "templar_assassin",
      why: "Wild Axes break her Refraction from range.",
    },
    {
      hero: "broodmother",
      why: "Axes and animals kill spiderlings fast.",
    },
  ],
  weakAgainst: [
    {
      hero: "axe",
      why: "Counter Helix kills your animals.",
    },
    {
      hero: "lich",
      why: "Chain Frost bounces through your units.",
    },
  ],
  synergies: [
    {
      hero: "juggernaut",
      why: "Your aura and Roar keep his target still.",
    },
    {
      hero: "dazzle",
      why: "Shallow Grave keeps you alive after you blink in.",
    },
  ],
  scenarios: [
    {
      id: "bm-roar-carry",
      title: "Roar the carry",
      situation: "25:00. The fight starts in the Dire jungle. Their carry stands behind two enemies.",
      takeaway: "Primal Roar is for the hero who wins fights. Blink to the side so the carry is in range, not the hero in front.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The front meets",
          text: "Their front line walks into your team.",
          tokens: [
            {
              id: "bm",
              kind: "ally",
              at: [46, 38],
              hero: "beastmaster",
            },
            {
              id: "a1",
              kind: "ally",
              at: [50, 40],
              label: "1",
            },
            {
              id: "a2",
              kind: "ally",
              at: [52, 37],
              label: "2",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [55, 32],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [56, 34],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [60, 28],
            },
          ],
        },
        {
          title: "Blink to the side",
          text: "Blink past the front line so their carry is close.",
          arrows: [
            {
              from: [46, 38],
              to: [56, 28],
            },
          ],
          focus: [56, 28],
        },
        {
          title: "Roar",
          text: "Primal Roar their carry. Your team kills them while they are stunned.",
          tokens: [
            {
              id: "bm",
              kind: "ally",
              at: [56, 28],
              hero: "beastmaster",
            },
          ],
          arrows: [
            {
              from: [56, 28],
              to: [60, 28],
            },
          ],
          focus: [60, 28],
        },
      ],
    },
  ],
};

export default hero;
