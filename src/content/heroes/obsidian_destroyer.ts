import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "obsidian_destroyer",
  role: "pos2",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A mana-hungry mage. Arcane Orb burns your own mana for big damage, Astral Imprisonment hides a hero away for a few seconds, Objurgation turns damage into mana loss, and Sanity's Eclipse hurts enemies based on how much more mana you have than they do.",
  curve: {
    early: 4,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed for Arcane Orb.",
    },
    {
      at: "~19 min",
      what: "Blink Dagger",
      why: "Blink in and Sanity's Eclipse.",
    },
    {
      at: "~25 min",
      what: "Hurricane Pike",
      why: "Keep enemies away and hit from far.",
    },
  ],
  teamfight: {
    target: "Low-mana heroes: Sanity's Eclipse hurts them most.",
    position: "Behind your team.",
    commit: "Blink in, Sanity's Eclipse on the group, then Arcane Orb the weakest.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Sanity's Eclipse kills his illusions.",
    },
    {
      hero: "sniper",
      why: "He has little mana, so Sanity's Eclipse hits him hard.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "Mana Break burns your mana.",
    },
    {
      hero: "nyx_assassin",
      why: "Mana Burn takes your big mana pool and turns it into damage.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Sanity's Eclipse on a group held by Reverse Polarity.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them while you blink in for Eclipse.",
    },
  ],
  scenarios: [
    {
      id: "od-imprison-save",
      title: "Imprison to save",
      situation: "18:00. Your carry is about to die in a fight.",
      takeaway: "Astral Imprisonment works on allies too. Hide your carry for a few seconds and the enemy's attack is wasted.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Your carry is low",
          text: "Your carry takes heavy damage and will die in a second.",
          tokens: [
            {
              id: "od",
              kind: "ally",
              at: [44, 58],
              hero: "obsidian_destroyer",
            },
            {
              id: "a1",
              kind: "ally",
              at: [48, 52],
              label: "1",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [50, 49],
            },
          ],
        },
        {
          title: "Imprison",
          text: "Astral Imprisonment your carry. The enemy loses the target; your carry returns with time to escape.",
          arrows: [
            {
              from: [44, 58],
              to: [48, 52],
            },
          ],
          focus: [48, 52],
        },
      ],
    },
  ],
};

export default hero;
