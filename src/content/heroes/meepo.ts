import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "meepo",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who is several heroes at once. Divided We Stand gives you clones that share your items, Earthbind nets enemies in place, Poof teleports a Meepo to another Meepo and hurts both spots, Ransack steals health on every hit, and Dig makes you invulnerable while you heal.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Earthbind and Poof",
      why: "Net the enemy mid and Poof onto them.",
    },
    {
      at: "Early game",
      what: "Power Treads and Dragon Lance",
      why: "The most common first items.",
    },
    {
      at: "Mid game",
      what: "Blink Dagger and Sange and Yasha",
      why: "Common to catch heroes and survive.",
    },
  ],
  teamfight: {
    target: "A hero alone: several Meepos kill one hero very fast.",
    position: "Out of sight, then blinking in together.",
    commit: "Blink in, Earthbind, Poof every Meepo onto the target, and pull a low Meepo out with Dig.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Nets and Poofs catch him alone.",
    },
    {
      hero: "drow_ranger",
      why: "She dies before she can run.",
    },
  ],
  weakAgainst: [
    {
      hero: "earthshaker",
      why: "Echo Slam kills all your clones.",
    },
    {
      hero: "leshrac",
      why: "Pulse Nova hurts every Meepo.",
    },
  ],
  synergies: [
    {
      hero: "wisp",
      why: "Tether keeps your main Meepo alive.",
    },
    {
      hero: "magnataur",
      why: "Reverse Polarity holds them for your Poofs.",
    },
  ],
  scenarios: [
    {
      id: "meepo-poof-gank",
      title: "Poof gank",
      situation: "12:00. One Meepo farms mid. Another farms your jungle. The enemy offlaner stands alone at the bottom lane.",
      takeaway: "Poof lets you be in two places. Net the target first, then Poof the other Meepos to it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Meepos split",
          text: "One Meepo farms mid, one is in your jungle.",
          tokens: [
            {
              id: "m1",
              kind: "ally",
              at: [45, 53],
              hero: "meepo",
            },
            {
              id: "m2",
              kind: "ally",
              at: [56, 71],
              hero: "meepo",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [70, 81],
            },
          ],
        },
        {
          title: "Net the target",
          text: "The jungle Meepo walks up and Earthbinds the offlaner.",
          tokens: [
            {
              id: "m2",
              kind: "ally",
              at: [66, 79],
              hero: "meepo",
            },
          ],
          arrows: [
            {
              from: [56, 71],
              to: [66, 79],
            },
            {
              from: [66, 79],
              to: [70, 81],
            },
          ],
          focus: [70, 81],
        },
        {
          title: "Poof in",
          text: "The mid Meepo Poofs to the other one. Both hit with Ransack.",
          tokens: [
            {
              id: "m1",
              kind: "ally",
              at: [67, 80],
              hero: "meepo",
            },
          ],
          arrows: [
            {
              from: [45, 53],
              to: [67, 80],
              tone: "ally",
            },
          ],
          focus: [70, 81],
        },
      ],
    },
  ],
};

export default hero;
