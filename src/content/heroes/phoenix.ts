import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "phoenix",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who burns fights down. Icarus Dive flies you forward and burns, Fire Spirits slow enemy attacks, Sun Ray heals allies and burns enemies, and Supernova turns you into an egg that stuns everyone if it survives.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 2–3",
      what: "Fire Spirits",
      why: "Damage and slow: you win lanes.",
    },
    {
      at: "Level 6",
      what: "Supernova",
      why: "A big stun on everyone near you if the egg survives.",
    },
    {
      at: "~9 min",
      what: "Tranquil Boots",
      why: "Pros buy them first: health to survive Dive.",
    },
  ],
  teamfight: {
    target: "Groups: Supernova stuns everyone near you.",
    position: "In the middle of the enemy team.",
    commit: "Dive in, Fire Spirits, then Supernova on top of them.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Sun Ray and Supernova hit all illusions.",
    },
    {
      hero: "sniper",
      why: "You Dive to him.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "His attacks break the egg.",
    },
    {
      hero: "juggernaut",
      why: "He kills your egg quickly.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them in your Supernova.",
    },
    {
      hero: "witch_doctor",
      why: "Death Ward hits the stunned group.",
    },
  ],
  scenarios: [
    {
      id: "phoenix-nova-group",
      title: "Supernova on a group",
      situation: "23:00. The enemy team stands together near your bottom tier-one tower.",
      takeaway: "Supernova must survive. Cast it where enemies stand together and your team can protect it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Dive in",
          text: "Icarus Dive into the group with your team behind.",
          tokens: [
            {
              id: "ph",
              kind: "ally",
              at: [66, 82],
              hero: "phoenix",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [72, 80],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [73, 82],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [72, 84],
            },
          ],
        },
        {
          title: "Supernova",
          text: "Supernova in the middle of them. Your team protects the egg.",
          tokens: [
            {
              id: "ph",
              kind: "ally",
              at: [72, 82],
              hero: "phoenix",
            },
          ],
          arrows: [
            {
              from: [66, 82],
              to: [72, 82],
            },
          ],
          focus: [72, 82],
        },
      ],
    },
  ],
};

export default hero;
