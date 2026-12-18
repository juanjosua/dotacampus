import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "spirit_breaker",
  role: "pos4",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A roamer who charges across the map. Charge of Darkness runs to any enemy and stuns them, Bulldoze makes you fast and hard to slow, Greater Bash knocks enemies back with your attacks, and Nether Strike jumps behind a target and stuns.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 3–4",
      what: "Charge of Darkness",
      why: "Charge a hero in another lane: you start fights all over the map.",
    },
    {
      at: "~12 min",
      what: "Phase Boots",
      why: "Pros buy them first: Charge plus speed catches anyone.",
    },
    {
      at: "~19 min",
      what: "Drum of Endurance",
      why: "Speed for your whole team, so they reach your Charge target.",
    },
  ],
  teamfight: {
    target: "The enemy carry or a support at the back.",
    position: "Far away: Charge starts from wherever you are.",
    commit: "Charge the target, Nether Strike when you land, and keep hitting with Bash.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Charge reaches him at the back.",
    },
    {
      hero: "crystal_maiden",
      why: "She cannot escape a Charge.",
    },
  ],
  weakAgainst: [
    {
      hero: "viper",
      why: "His slows and damage beat you.",
    },
    {
      hero: "axe",
      why: "Berserker's Call stops you after you land.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Your stuns hold the target while Death Ward shoots.",
    },
    {
      hero: "magnataur",
      why: "You land in the fight just as Reverse Polarity groups them.",
    },
  ],
  scenarios: [
    {
      id: "sb-charge-from-afar",
      title: "Charge from far away",
      situation: "9:00. The enemy mid stands alone in the middle lane. You are in your top jungle.",
      takeaway: "Charge is a gank from anywhere. Tell your mid before you start, so they are ready when you land.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Start the Charge",
          text: "Charge the enemy mid. Your mid stays close to keep them there.",
          tokens: [
            {
              id: "sb",
              kind: "ally",
              at: [24, 45],
              hero: "spirit_breaker",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [48.5, 49],
            },
            {
              id: "a2",
              kind: "ally",
              at: [45, 52],
              label: "2",
            },
          ],
          arrows: [
            {
              from: [24, 45],
              to: [48.5, 49],
            },
          ],
        },
        {
          title: "Land and Bash",
          text: "You arrive and stun. Nether Strike as they try to walk away; your mid finishes.",
          tokens: [
            {
              id: "sb",
              kind: "ally",
              at: [47.5, 50],
              hero: "spirit_breaker",
            },
          ],
          focus: [48.5, 49],
        },
      ],
    },
  ],
};

export default hero;
