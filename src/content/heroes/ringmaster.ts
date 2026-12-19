import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "ringmaster",
  role: "pos4",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who runs a dark circus. Tame the Beasts cracks a whip that hurts and frightens enemies, Escape Act hides an ally in a box and lets them leave fast, Impalement Arts throws a dagger that makes a hero bleed, and Wheel of Wonder rolls out a wheel that stops every enemy who looks at it.",
  curve: {
    early: 3,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "~9 min",
      what: "Magic Wand",
      why: "Pros buy it early to survive harass.",
    },
    {
      at: "~13 min",
      what: "Arcane Boots",
      why: "Pros buy them for mana.",
    },
    {
      at: "~27 min",
      what: "Blink Dagger",
      why: "Pros buy it to place Wheel of Wonder well.",
    },
  ],
  teamfight: {
    target: "The group: Wheel of Wonder stops everyone who faces it.",
    position: "To the side, where the wheel can roll into them.",
    commit: "Roll Wheel of Wonder into their group, whip the heroes who come at you, and Escape Act the ally they focus.",
  },
  strongAgainst: [
    {
      hero: "phantom_assassin",
      why: "Wheel of Wonder stops her dive.",
    },
    {
      hero: "juggernaut",
      why: "Escape Act saves the ally he spins on.",
    },
  ],
  weakAgainst: [
    {
      hero: "antimage",
      why: "He blinks onto you before the wheel lands.",
    },
    {
      hero: "silencer",
      why: "Global Silence stops your tricks.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for the wheel.",
    },
    {
      hero: "legion_commander",
      why: "Wheel holds them for her blink and Duel.",
    },
  ],
  scenarios: [
    {
      id: "ringmaster-escape-act",
      title: "Box the ally",
      situation: "17:00. Your mid is caught by two enemies near the top rune.",
      takeaway: "Escape Act takes your ally out of the fight for a moment. Use it when they are about to die, not before.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Mid is caught",
          text: "Two enemies hit your mid near the top rune.",
          tokens: [
            {
              id: "rm",
              kind: "ally",
              at: [36, 50],
              hero: "ringmaster",
            },
            {
              id: "a2",
              kind: "ally",
              at: [39, 45],
              label: "2",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [41, 42],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [37, 42],
            },
          ],
        },
        {
          title: "Escape Act",
          text: "Escape Act your mid just before they die.",
          arrows: [
            {
              from: [36, 50],
              to: [39, 45],
              tone: "ally",
            },
          ],
          focus: [39, 45],
        },
        {
          title: "They walk out",
          text: "Your mid comes out fast and walks back to the tower.",
          tokens: [
            {
              id: "a2",
              kind: "ally",
              at: "radMidT2",
              label: "2",
            },
            {
              id: "rm",
              kind: "ally",
              at: [34, 56],
              hero: "ringmaster",
            },
          ],
          arrows: [
            {
              from: [39, 45],
              to: "radMidT2",
              tone: "ally",
            },
          ],
          focus: "radMidT2",
        },
      ],
    },
  ],
};

export default hero;
