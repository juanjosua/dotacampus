import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "kunkka",
  role: "pos3",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "An admiral who controls fights with water. Torrent launches enemies into the air after a short delay, Tidebringer makes your next attack cleave a huge area, X Marks the Spot returns a hero to where you marked them, and Ghostship crashes into enemies and protects your allies.",
  curve: {
    early: 4,
    mid: 4,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Tidebringer",
      why: "One big cleave attack wins every trade in lane and stacks camps quickly.",
    },
    {
      at: "~7 min",
      what: "Phase Boots",
      why: "Pros buy them first: you stay on top of the enemy and run between fights.",
    },
    {
      at: "~16 min",
      what: "Aghanim's Scepter",
      why: "Your fights get even stronger; pros buy it before Black King Bar.",
    },
  ],
  teamfight: {
    target: "A group: Ghostship and Torrent hit everyone in an area.",
    position: "At the front with your team, ready to drop Ghostship.",
    commit: "X Marks the Spot an enemy, Torrent where they will return, then Ghostship the group.",
  },
  strongAgainst: [
    {
      hero: "phantom_lancer",
      why: "Tidebringer and Ghostship clear his illusions.",
    },
    {
      hero: "sniper",
      why: "X and Torrent catch him in place.",
    },
  ],
  weakAgainst: [
    {
      hero: "puck",
      why: "He dodges Torrent and silences you.",
    },
    {
      hero: "antimage",
      why: "He Blinks out of Torrent before it lands.",
    },
  ],
  synergies: [
    {
      hero: "witch_doctor",
      why: "Torrent and Ghostship hold enemies inside Death Ward.",
    },
    {
      hero: "tiny",
      why: "Two area stuns at once: enemies cannot dodge both.",
    },
  ],
  scenarios: [
    {
      id: "kunkka-x-torrent",
      title: "X, then Torrent where they return",
      situation: "7:00. The enemy support stands alone at the edge of your top lane.",
      takeaway: "X Marks the Spot tells you exactly where the enemy will be. Cast Torrent there and recall them into it.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Mark them",
          text: "Cast X Marks the Spot on the support. Torrent their mark before they move away.",
          tokens: [
            {
              id: "ku",
              kind: "ally",
              at: [16, 33],
              hero: "kunkka",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [18, 27],
            },
            {
              id: "w",
              kind: "enemyCreeps",
              at: [16.2, 28.5],
            },
          ],
          arrows: [
            {
              from: [16, 33],
              to: [18, 27],
            },
          ],
        },
        {
          title: "Recall into the Torrent",
          text: "They walk away. Return them: they land in the Torrent and fly up. Your lane follows.",
          tokens: [
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [18, 27],
            },
            {
              id: "a5",
              kind: "ally",
              at: [15, 31],
              label: "5",
            },
          ],
          arrows: [
            {
              from: [19, 23],
              to: [18, 27],
              tone: "enemy",
            },
          ],
          focus: [18, 27],
        },
      ],
    },
  ],
};

export default hero;
