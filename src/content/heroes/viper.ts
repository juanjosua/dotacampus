import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "viper",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A poisonous lane bully. Poison Attack slows and damages with your attacks, Nethertoxin breaks passives and hurts more the lower the enemy is, Corrosive Skin poisons attackers, and Viper Strike slows one target heavily.",
  curve: {
    early: 5,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Poison Attack",
      why: "Your attacks slow and hurt: no one wins a lane against you.",
    },
    {
      at: "~7 min",
      what: "Power Treads",
      why: "Pros buy them first: more attack speed for more poison.",
    },
    {
      at: "~20 min",
      what: "Aghanim's Scepter",
      why: "You can fight and push with even more damage.",
    },
  ],
  teamfight: {
    target: "The hero who must reach your team: your slows stop them.",
    position: "At the front, close to the enemy.",
    commit: "Viper Strike their carry and keep hitting.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Nethertoxin breaks her Blur.",
    },
    {
      hero: "spirit_breaker",
      why: "Slows stop him from reaching your team.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He out-farms you late.",
    },
    {
      hero: "sniper",
      why: "He hits you from far away.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Your slows hold them inside Death Ward.",
    },
    {
      hero: "magnataur",
      why: "Grouped enemies take your poison.",
    },
  ],
  scenarios: [
    {
      id: "viper-win-lane",
      title: "Win your lane with poison",
      situation: "2:00. You play mid against a melee hero.",
      takeaway: "Poison Attack hurts every time. Hit the hero, not the creeps, whenever it is free.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Hit the hero",
          text: "Attack the enemy mid every time they come for a last hit.",
          tokens: [
            {
              id: "vi",
              kind: "ally",
              at: [45, 52.5],
              hero: "viper",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [48, 49.5],
            },
            {
              id: "w",
              kind: "enemyCreeps",
              at: [47.5, 50.5],
            },
          ],
          arrows: [
            {
              from: [45, 52.5],
              to: [48, 49.5],
            },
          ],
        },
        {
          title: "They back off",
          text: "Slowed and low, they leave the lane. You farm alone.",
          tokens: [
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [51.5, 46],
            },
          ],
          arrows: [
            {
              from: [48, 49.5],
              to: [51.5, 46],
              tone: "enemy",
            },
          ],
          focus: [47.5, 50.5],
        },
      ],
    },
  ],
};

export default hero;
