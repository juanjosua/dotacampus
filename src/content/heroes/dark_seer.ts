import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "dark_seer",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An offlaner who changes fights with his spells. Vacuum pulls enemies together, Ion Shell burns everything near the unit you cast it on, Surge makes an ally run very fast, and Wall of Replica makes copies of every enemy hero who walks through it.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Ion Shell",
      why: "Shell your creeps and farm the wave while it hurts enemies near it.",
    },
    {
      at: "~16 min",
      what: "Orchid Malevolence",
      why: "Pros buy it to silence a key hero.",
    },
    {
      at: "~22 min",
      what: "Blink Dagger",
      why: "Pros buy it to Vacuum several heroes at once.",
    },
  ],
  teamfight: {
    target: "Enemies standing close: Vacuum pulls them into one spot.",
    position: "At the side of the fight, out of sight.",
    commit: "Blink in, Vacuum, Wall of Replica through the group, then Ion Shell your front line.",
  },
  strongAgainst: [
    {
      hero: "meepo",
      why: "Ion Shell and Vacuum hit every Meepo.",
    },
    {
      hero: "naga_siren",
      why: "Ion Shell burns her illusions.",
    },
  ],
  weakAgainst: [
    {
      hero: "silencer",
      why: "Global Silence stops your Vacuum and Wall.",
    },
    {
      hero: "doom_bringer",
      why: "Doom stops you from casting.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Vacuum then Reverse Polarity catches the whole team.",
    },
    {
      hero: "faceless_void",
      why: "Vacuum the group into Chronosphere.",
    },
  ],
  scenarios: [
    {
      id: "ds-vacuum-wall",
      title: "Vacuum and Wall",
      situation: "26:00. Four enemies stand around the top Roshan pit.",
      takeaway: "Vacuum puts them in one spot; Wall of Replica on that spot hits all of them. Cast the Wall right after Vacuum.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They stand near the pit",
          text: "Four enemies are spread around Roshan.",
          tokens: [
            {
              id: "ds",
              kind: "ally",
              at: [26, 44],
              hero: "dark_seer",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [31, 35],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [34, 37],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [32, 40],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [29, 37],
            },
          ],
        },
        {
          title: "Blink and Vacuum",
          text: "Blink in and Vacuum. They are pulled to one point.",
          tokens: [
            {
              id: "ds",
              kind: "ally",
              at: [30, 41],
              hero: "dark_seer",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [32, 37],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [33, 37],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [32, 38],
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [31, 37],
            },
          ],
          arrows: [
            {
              from: [26, 44],
              to: [30, 41],
            },
          ],
          focus: [32, 37],
        },
        {
          title: "Wall through them",
          text: "Wall of Replica across the group. Each hero gets a copy that fights for you.",
          arrows: [
            {
              from: [28, 39],
              to: [36, 35],
            },
          ],
          focus: [32, 37],
        },
      ],
    },
  ],
};

export default hero;
