import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "winter_wyvern",
  role: "pos5",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who can turn enemies against each other. Arctic Burn gives you range and burns enemies you hit, Splinter Blast hits enemies around the target, Cold Embrace freezes an ally and heals them, and Winter's Curse makes enemies attack their own ally.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "Level 2–3",
      what: "Arctic Burn",
      why: "Long range harass in lane.",
    },
    {
      at: "Level 6",
      what: "Winter's Curse",
      why: "Enemies hit their own carry: you can turn any fight.",
    },
    {
      at: "~23 min",
      what: "Blink Dagger",
      why: "Blink in to Curse the right target.",
    },
  ],
  teamfight: {
    target: "The enemy carry, surrounded by their team: Curse them.",
    position: "Behind your team, waiting for the right moment.",
    commit: "Winter's Curse the enemy in the middle of their team, Cold Embrace allies in danger.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "His illusions attack him under Curse.",
    },
    {
      hero: "juggernaut",
      why: "Cold Embrace saves allies from Omnislash.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He kills you fast.",
    },
    {
      hero: "bloodseeker",
      why: "Rupture punishes you.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Curse.",
    },
    {
      hero: "enigma",
      why: "Black Hole then Curse.",
    },
  ],
  scenarios: [
    {
      id: "ww-curse-the-carry",
      title: "Curse the carry",
      situation: "25:00. The enemy team dives your carry under your tower.",
      takeaway: "Winter's Curse makes enemies attack their own ally. Cast it on the hero in the middle of their team.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They dive",
          text: "Three enemies dive your carry under your tower.",
          tokens: [
            {
              id: "ww",
              kind: "ally",
              at: [36, 56],
              hero: "winter_wyvern",
            },
            {
              id: "a1",
              kind: "ally",
              at: [41, 55],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [43, 52],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [44, 55],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [42, 50],
            },
          ],
        },
        {
          title: "Curse their carry",
          text: "Curse their carry. Their team hits him instead of yours.",
          arrows: [
            {
              from: [36, 56],
              to: [43, 52],
            },
          ],
          focus: [43, 52],
        },
      ],
    },
  ],
};

export default hero;
