import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "snapfire",
  role: "pos4",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A grandma who fights with a shotgun and a lizard. Scatterblast hits enemies in a cone and slows them close up, Firesnap Cookie makes an ally jump and stuns where they land, Lil' Shredder gives you many fast attacks that lower armor, and Mortimer Kisses lobs fire balls that stun and burn an area.",
  curve: {
    early: 4,
    mid: 3,
    late: 3,
  },
  spikes: [
    {
      at: "Early game",
      what: "Boots of Travel",
      why: "Common in public games to join fights anywhere.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger",
      why: "Common to get in range for Mortimer Kisses.",
    },
    {
      at: "Mid game",
      what: "Black King Bar",
      why: "Common so you can keep casting.",
    },
  ],
  teamfight: {
    target: "Their group: Mortimer Kisses hits everyone in the area.",
    position: "To the side, safe enough to channel.",
    commit: "Cookie an ally into them, then Mortimer Kisses where they stand while your team fights.",
  },
  strongAgainst: [
    {
      hero: "broodmother",
      why: "Scatterblast clears spiders.",
    },
    {
      hero: "meepo",
      why: "Kisses hits every Meepo.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge stops your Kisses.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you fast.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity groups them for Kisses.",
    },
    {
      hero: "legion_commander",
      why: "Cookie throws her into a Duel.",
    },
  ],
  scenarios: [
    {
      id: "snap-cookie-save",
      title: "Cookie to escape",
      situation: "11:00. Your carry is chased by two enemies in your bottom jungle.",
      takeaway: "Firesnap Cookie makes an ally jump forward. Feed it to an ally facing away from the enemy so they jump to safety.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Carry is chased",
          text: "Two enemies chase your carry.",
          tokens: [
            {
              id: "sn",
              kind: "ally",
              at: [58, 74],
              hero: "snapfire",
            },
            {
              id: "a1",
              kind: "ally",
              at: [56, 70],
              label: "1",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [54, 65],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [57, 64],
            },
          ],
        },
        {
          title: "Cookie",
          text: "Feed your carry the cookie. They jump away and stun where they land.",
          tokens: [
            {
              id: "a1",
              kind: "ally",
              at: [58, 77],
              label: "1",
            },
          ],
          arrows: [
            {
              from: [56, 70],
              to: [58, 77],
              tone: "ally",
            },
          ],
          focus: [58, 77],
        },
        {
          title: "Scatterblast",
          text: "Scatterblast the chasers to slow them. You both escape.",
          arrows: [
            {
              from: [58, 74],
              to: [55, 67],
            },
          ],
          focus: [55, 67],
        },
      ],
    },
  ],
};

export default hero;
