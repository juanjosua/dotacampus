import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "legion_commander",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An offlaner who wins one-on-one fights. Overwhelming Odds hits harder the more enemies stand in it, Press the Attack removes debuffs and heals an ally, Moment of Courage strikes back with lifesteal when you are attacked, and Duel forces a hero to fight you; whoever wins gains damage for the rest of the game.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Overwhelming Odds",
      why: "Push the wave and harass the heroes behind it.",
    },
    {
      at: "Early game",
      what: "Blink Dagger",
      why: "The most common big item; it starts every Duel.",
    },
    {
      at: "Mid game",
      what: "Blade Mail and Black King Bar",
      why: "Common so the Duel is not stopped and their help hurts them.",
    },
  ],
  teamfight: {
    target: "A support or carry you can kill inside the Duel.",
    position: "In fog near the fight with Blink Dagger.",
    commit: "Blink in, Press the Attack yourself, Duel the hero you can win against.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Duel catches him far from his team.",
    },
    {
      hero: "crystal_maiden",
      why: "A Duel ends her before she can cast.",
    },
  ],
  weakAgainst: [
    {
      hero: "lion",
      why: "Hex and Finger break the Duel from outside.",
    },
    {
      hero: "omniknight",
      why: "Repel and Guardian Angel save the hero you Duel.",
    },
  ],
  synergies: [
    {
      hero: "vengefulspirit",
      why: "Nether Swap brings the target to you.",
    },
    {
      hero: "lion",
      why: "Hex holds a hero still for your blink.",
    },
  ],
  scenarios: [
    {
      id: "lc-duel-support",
      title: "Duel the support",
      situation: "16:00. The enemy support wards alone near your safe lane.",
      takeaway: "Your first Duels should be on heroes you will beat. Each win makes you stronger for the rest of the game.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "A support wards",
          text: "The enemy support places a ward near your jungle.",
          tokens: [
            {
              id: "lc",
              kind: "ally",
              at: [56, 78],
              hero: "legion_commander",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [62, 72],
            },
            {
              id: "w1",
              kind: "ward",
              at: [62, 72],
            },
          ],
        },
        {
          title: "Blink and Duel",
          text: "Blink onto them, Press the Attack yourself, and Duel.",
          tokens: [
            {
              id: "lc",
              kind: "ally",
              at: [61, 73],
              hero: "legion_commander",
            },
          ],
          arrows: [
            {
              from: [56, 78],
              to: [61, 73],
            },
          ],
          focus: [62, 72],
        },
        {
          title: "You win",
          text: "You win the Duel and keep the damage for the whole game.",
          focus: [62, 72],
        },
      ],
    },
  ],
};

export default hero;
