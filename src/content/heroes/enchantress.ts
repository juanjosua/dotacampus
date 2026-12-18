import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "enchantress",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who turns jungle creeps into an army. Untouchable slows the attacks of enemies who hit you, Enchant takes control of a creep or slows a hero, Nature's Attendants heals nearby allies, and Impetus makes your attacks hit harder the farther the target is.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Enchant",
      why: "Take a big jungle creep and use its spell in lane.",
    },
    {
      at: "~23 min",
      what: "Power Treads",
      why: "Pros buy them late: attack speed for Impetus.",
    },
    {
      at: "~27 min",
      what: "Aghanim's Scepter",
      why: "Pros buy it: more range and damage from far away.",
    },
  ],
  teamfight: {
    target: "Heroes who attack you: Untouchable slows them.",
    position: "Behind your team, at maximum attack range.",
    commit: "Hit with Impetus from far away, Nature's Attendants when allies get hurt.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Untouchable slows her attacks.",
    },
    {
      hero: "chaos_knight",
      why: "Untouchable slows all his illusions.",
    },
  ],
  weakAgainst: [
    {
      hero: "storm_spirit",
      why: "Magic damage ignores Untouchable.",
    },
    {
      hero: "lion",
      why: "Spells, not attacks, kill you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Long-range Impetus hits enemies held in place.",
    },
    {
      hero: "sniper",
      why: "Two long-range heroes at the back.",
    },
  ],
  scenarios: [
    {
      id: "ench-heal-fight",
      title: "Heal the fight",
      situation: "18:00. Your team fights two enemies under your bottom tier-one tower.",
      takeaway: "Nature's Attendants heals everyone near you. Stand where your allies are, then keep hitting with Impetus.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The fight starts",
          text: "Two enemies dive your tower.",
          tokens: [
            {
              id: "en",
              kind: "ally",
              at: [70, 84],
              hero: "enchantress",
            },
            {
              id: "a1",
              kind: "ally",
              at: [73, 81],
              label: "1",
            },
            {
              id: "a3",
              kind: "ally",
              at: [75, 82],
              label: "3",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [76, 78],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [74, 78],
            },
          ],
        },
        {
          title: "Heal and hit",
          text: "Nature's Attendants next to your allies, then Impetus the diver.",
          arrows: [
            {
              from: [70, 84],
              to: [75, 78],
            },
          ],
          focus: [74, 80],
        },
      ],
    },
  ],
};

export default hero;
