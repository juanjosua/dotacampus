import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "sniper",
  role: "pos2",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A ranged hero who hits from very far away. Shrapnel rains down damage and slows, Headshot stuns and knocks back, Take Aim gives you even more range, and Assassinate shoots one enemy from very far.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Headshot",
      why: "Long range harass in lane.",
    },
    {
      at: "~7 min",
      what: "Power Treads",
      why: "Pros buy Treads first: more attack speed.",
    },
    {
      at: "~15 min",
      what: "Aghanim's Scepter",
      why: "More damage from far away.",
    },
  ],
  teamfight: {
    target: "Whatever is in range; you are safe only far away.",
    position: "At the very back of your team.",
    commit: "Shrapnel the group, then keep attacking from max range.",
  },
  strongAgainst: [
    {
      hero: "pudge",
      why: "You hit him before he can hook you.",
    },
    {
      hero: "viper",
      why: "You out-range his poison.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge reaches you anywhere.",
    },
    {
      hero: "phantom_assassin",
      why: "Phantom Strike reaches you at the back.",
    },
  ],
  synergies: [
    {
      hero: "faceless_void",
      why: "You hit enemies frozen in Chronosphere.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while you shoot.",
    },
  ],
  scenarios: [
    {
      id: "sniper-stay-back",
      title: "Stay at max range",
      situation: "25:00. Your team defends your mid tier-one tower.",
      takeaway: "Sniper wins only from far away. Never step forward to reach a target.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Find your place",
          text: "Stand behind your team at max range.",
          tokens: [
            {
              id: "sn",
              kind: "ally",
              at: [35, 60],
              hero: "sniper",
            },
            {
              id: "a3",
              kind: "ally",
              at: [41, 54],
              label: "3",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [45, 51],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [44, 49],
            },
          ],
        },
        {
          title: "Shrapnel and shoot",
          text: "Shrapnel the group and attack the closest enemy.",
          arrows: [
            {
              from: [35, 60],
              to: [44.5, 50],
            },
          ],
          focus: [44.5, 50],
        },
      ],
    },
  ],
};

export default hero;
