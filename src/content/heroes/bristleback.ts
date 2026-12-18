import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "bristleback",
  role: "pos3",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A tank who gets stronger the more spells he casts. Viscous Nasal Goo slows and lowers armor, Quill Spray damages everything around you, Bristleback takes less damage from behind, and Warpath makes you faster and stronger each time you cast.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Quill Spray",
      why: "Spray stacks damage: you win lanes by spamming it.",
    },
    {
      at: "~8 min",
      what: "Phase Boots",
      why: "Pros buy them first: you stick to enemies and run into fights.",
    },
    {
      at: "~14 min",
      what: "Consecrated Wraps",
      why: "Pros buy them in 7.42: even harder to kill.",
    },
  ],
  teamfight: {
    target: "Whoever is closest: your quills hit everyone.",
    position: "In the middle of the enemy team, back turned to danger.",
    commit: "Goo the closest target, spam Quill Spray, and turn your back to the heroes hitting you.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Quill Spray hits every illusion.",
    },
    {
      hero: "juggernaut",
      why: "His damage does little to your back.",
    },
  ],
  weakAgainst: [
    {
      hero: "viper",
      why: "Nethertoxin breaks Bristleback.",
    },
    {
      hero: "antimage",
      why: "Mana Break stops your spells.",
    },
  ],
  synergies: [
    {
      hero: "dazzle",
      why: "Your tankiness plus his heals.",
    },
    {
      hero: "witch_doctor",
      why: "Maledict and Quills: lots of damage over time.",
    },
  ],
  scenarios: [
    {
      id: "bb-turn-your-back",
      title: "Turn your back to the danger",
      situation: "20:00. You are in the middle of a fight. Three enemies hit you from the same side.",
      takeaway: "Bristleback takes much less damage from behind. Face away from the heroes hitting you and keep spraying.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They hit you from the front",
          text: "Three enemies hit you from the north.",
          tokens: [
            {
              id: "bb",
              kind: "ally",
              at: [50, 60],
              hero: "bristleback",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [50, 55],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [48, 56],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [52, 56],
            },
          ],
        },
        {
          title: "Walk away, keep spraying",
          text: "Walk south: your back faces them. Quill Spray keeps hitting them as they chase.",
          tokens: [
            {
              id: "bb",
              kind: "ally",
              at: [50, 64],
              hero: "bristleback",
            },
          ],
          arrows: [
            {
              from: [50, 60],
              to: [50, 64],
            },
          ],
          focus: [50, 60],
        },
      ],
    },
  ],
};

export default hero;
