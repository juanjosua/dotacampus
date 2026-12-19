import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "kez",
  role: "pos1",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who fights with two weapons and switches between them. With the Katana, Echo Slash cuts a line twice, Grappling Claw pulls you to a hero or tree, and Raptor Dance hits everyone around you. With the Sai, Falcon Rush lets you rush between targets, Talon Toss silences, and Raven's Veil marks every hero near you.",
  curve: {
    early: 4,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "~8 min",
      what: "Falcon Blade",
      why: "Pros buy it first for damage and mana.",
    },
    {
      at: "~15 min",
      what: "Desolator",
      why: "Pros buy it to kill heroes and towers fast.",
    },
    {
      at: "~24 min",
      what: "Black King Bar",
      why: "Pros buy it so you can switch weapons in the middle of a fight.",
    },
  ],
  teamfight: {
    target: "Supports and spell casters you can reach with Grappling Claw.",
    position: "At the side, near trees for Grappling Claw.",
    commit: "Claw in, Echo Slash the group, switch to Sai and Talon Toss the caster, then Raptor Dance when you are surrounded.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "Grappling Claw reaches her before she can move.",
    },
    {
      hero: "lion",
      why: "Talon Toss silences him before Hex.",
    },
  ],
  weakAgainst: [
    {
      hero: "axe",
      why: "Berserker's Call stops your combo.",
    },
    {
      hero: "lion",
      why: "Hex lands first if you jump in carelessly.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity holds them for Raptor Dance.",
    },
    {
      hero: "dark_willow",
      why: "Bramble Maze holds them for Echo Slash.",
    },
  ],
  scenarios: [
    {
      id: "kez-claw-tree",
      title: "Claw to a tree",
      situation: "18:00. You farm the Radiant jungle. Two enemies come to gank you.",
      takeaway: "Grappling Claw works on trees too. Look for a tree away from the gank before you need it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "The gank comes",
          text: "Two enemies come from the river.",
          tokens: [
            {
              id: "kz",
              kind: "ally",
              at: [56, 70],
              hero: "kez",
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [58, 61],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [61, 63],
            },
          ],
        },
        {
          title: "Claw away",
          text: "Grappling Claw to a tree behind you, toward your tower.",
          tokens: [
            {
              id: "kz",
              kind: "ally",
              at: [62, 76],
              hero: "kez",
            },
          ],
          arrows: [
            {
              from: [56, 70],
              to: [62, 76],
            },
          ],
          focus: [62, 76],
        },
        {
          title: "Safe",
          text: "You are at your tower before they reach you.",
          tokens: [
            {
              id: "kz",
              kind: "ally",
              at: "radBotT1",
              hero: "kez",
            },
          ],
          arrows: [
            {
              from: [62, 76],
              to: "radBotT1",
            },
          ],
          focus: "radBotT1",
        },
      ],
    },
  ],
};

export default hero;
