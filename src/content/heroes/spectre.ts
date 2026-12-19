import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "spectre",
  role: "pos1",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A late game carry who can appear anywhere. Spectral Dagger leaves a path you can walk through anything on, Desolate adds damage to a hero who is alone, Dispersion sends back part of the damage you take, and Haunt sends an image of you to every enemy hero so you can join any fight.",
  curve: {
    early: 2,
    mid: 4,
    late: 5,
  },
  spikes: [
    {
      at: "Early game",
      what: "Hand of Midas",
      why: "Common in public games to grow faster.",
    },
    {
      at: "Mid game",
      what: "Radiance",
      why: "Common to farm fast and burn enemies near you.",
    },
    {
      at: "Mid game",
      what: "Manta Style",
      why: "Common for more stats and images.",
    },
  ],
  teamfight: {
    target: "Their whole team: Haunt reaches every hero.",
    position: "Anywhere on the map until the fight starts.",
    commit: "Wait for the fight, Haunt, then step to the hero you can kill and hit.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Haunt reaches him wherever he hides.",
    },
    {
      hero: "lina",
      why: "Dispersion and health beat her burst.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break and blink kite you.",
    },
    {
      hero: "ancient_apparition",
      why: "Ice Blast stops your healing.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity and Haunt join one fight.",
    },
    {
      hero: "silencer",
      why: "Global Silence while you Haunt.",
    },
  ],
  scenarios: [
    {
      id: "spectre-haunt",
      title: "Haunt into the fight",
      situation: "32:00. Your team fights at the top lane. You farm in your bottom jungle.",
      takeaway: "Haunt lets you join any fight. Wait for your team to start, then Haunt and step to the best target.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Fight top",
          text: "Your team fights at the top lane. You are far away.",
          tokens: [
            {
              id: "sp",
              kind: "ally",
              at: [56, 72],
              hero: "spectre",
            },
            {
              id: "a3",
              kind: "ally",
              at: [18, 32],
              label: "3",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [20, 28],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [22, 30],
            },
          ],
        },
        {
          title: "Haunt",
          text: "Haunt. An image of you appears next to every enemy.",
          focus: [20, 29],
        },
        {
          title: "Step in",
          text: "Step to their carry and hit. You are in the fight.",
          tokens: [
            {
              id: "sp",
              kind: "ally",
              at: [21, 29],
              hero: "spectre",
            },
          ],
          arrows: [
            {
              from: [56, 72],
              to: [21, 29],
              tone: "ally",
            },
          ],
          focus: [20, 28],
        },
      ],
    },
  ],
};

export default hero;
