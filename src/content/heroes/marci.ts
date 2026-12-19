import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "marci",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A fighter who protects her friends. Dispose throws a unit behind you, Rebound bounces off an ally and lands on enemies to slow them, Bodyguard gives you and an ally lifesteal and damage, and Unleash gives you a flurry of fast punches that end in a pulse that hurts and slows.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Dispose",
      why: "Throw the enemy laner into your tower or your carry.",
    },
    {
      at: "Early game",
      what: "Phase Boots and Helm of the Dominator",
      why: "The most common first items.",
    },
    {
      at: "Mid game",
      what: "Black King Bar and Blink Dagger",
      why: "Common so Unleash is not stopped.",
    },
  ],
  teamfight: {
    target: "A support or carry who cannot escape.",
    position: "Close to the ally you protect, ready to Rebound in.",
    commit: "Rebound onto the group, Dispose the key hero into your team, then Unleash on them.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Rebound reaches him and Dispose throws him into your team.",
    },
    {
      hero: "crystal_maiden",
      why: "One Unleash kills her.",
    },
  ],
  weakAgainst: [
    {
      hero: "winter_wyvern",
      why: "Cold Embrace and Curse stop your punches.",
    },
    {
      hero: "lion",
      why: "Hex ends your Unleash.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Dispose a hero into Reverse Polarity.",
    },
    {
      hero: "ursa",
      why: "Bodyguard and Fury Swipes kill fast.",
    },
  ],
  scenarios: [
    {
      id: "marci-dispose-tower",
      title: "Throw them under your tower",
      situation: "6:00. The enemy offlaner walks close to your bottom tower to hit your carry.",
      takeaway: "Dispose throws a hero behind you. Stand so 'behind you' is your tower.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They come close",
          text: "The enemy offlaner walks forward to hit your carry.",
          tokens: [
            {
              id: "mc",
              kind: "ally",
              at: [70, 81],
              hero: "marci",
            },
            {
              id: "a1",
              kind: "ally",
              at: [69, 80],
              label: "1",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [66, 81],
            },
          ],
        },
        {
          title: "Stand between",
          text: "Stay between them and your tower, so the tower is behind you.",
          tokens: [
            {
              id: "mc",
              kind: "ally",
              at: [68.5, 81],
              hero: "marci",
            },
          ],
          arrows: [
            {
              from: [70, 81],
              to: [68.5, 81],
            },
          ],
          focus: [67, 81],
        },
        {
          title: "Dispose",
          text: "Dispose them under your tower. They land slowed; your carry and tower hit.",
          tokens: [
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: "radBotT1",
            },
          ],
          arrows: [
            {
              from: [66, 81],
              to: "radBotT1",
              tone: "enemy",
            },
          ],
          focus: "radBotT1",
        },
      ],
    },
  ],
};

export default hero;
