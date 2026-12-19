import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "chen",
  role: "pos5",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A support who takes control of jungle creeps. Penitence slows an enemy and makes allies hit them faster, Holy Persuasion turns a creep into your own unit, Divine Favor heals and protects an ally, and Hand of God heals every ally on the map at once.",
  curve: {
    early: 4,
    mid: 3,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–3",
      what: "Holy Persuasion",
      why: "Take a big jungle creep to pull, stack and fight with.",
    },
    {
      at: "~23 min",
      what: "Solar Crest",
      why: "Pros buy it to make your carry stronger in fights.",
    },
    {
      at: "~28 min",
      what: "Guardian Greaves",
      why: "Pros buy it to heal and protect your team.",
    },
  ],
  teamfight: {
    target: "The hero who dives your carry: Penitence slows them.",
    position: "Behind your team with your creeps in front.",
    commit: "Send creeps in, Penitence their front hero, Hand of God when several allies are low.",
  },
  strongAgainst: [
    {
      hero: "broodmother",
      why: "Your creeps fight spiderlings in the jungle.",
    },
    {
      hero: "lycan",
      why: "Your army can fight his wolves early.",
    },
  ],
  weakAgainst: [
    {
      hero: "axe",
      why: "Counter Helix kills your creeps.",
    },
    {
      hero: "sven",
      why: "Great Cleave clears your army.",
    },
  ],
  synergies: [
    {
      hero: "tidehunter",
      why: "Your creeps push while Ravage holds them.",
    },
    {
      hero: "phantom_lancer",
      why: "Hand of God and Divine Favor keep him farming.",
    },
  ],
  scenarios: [
    {
      id: "chen-early-push",
      title: "Creep push at 8 minutes",
      situation: "8:00. You own three jungle creeps. The enemy offlane tower has only two heroes near it.",
      takeaway: "Chen's creeps are strongest early. Use them to take a tower before the enemy can fight five units.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Gather the creeps",
          text: "You and three creeps meet your safelane carry.",
          tokens: [
            {
              id: "ch",
              kind: "ally",
              at: [68, 76],
              hero: "chen",
            },
            {
              id: "a1",
              kind: "ally",
              at: [72, 80],
              label: "1",
            },
            {
              id: "c1",
              kind: "allyCreeps",
              at: [70, 78],
            },
          ],
        },
        {
          title: "Walk to their tower",
          text: "Push the wave to the enemy bottom T1 with all your units.",
          tokens: [
            {
              id: "c1",
              kind: "allyCreeps",
              at: [80.5, 67],
            },
          ],
          arrows: [
            {
              from: [70, 78],
              to: [80.5, 80],
            },
            {
              from: [80.5, 80],
              to: [80.5, 67],
            },
          ],
          focus: "direBotT1",
        },
        {
          title: "Take it",
          text: "Penitence the hero who defends; your creeps and carry hit the tower.",
          tokens: [
            {
              id: "ch",
              kind: "ally",
              at: [80, 69],
              hero: "chen",
            },
            {
              id: "a1",
              kind: "ally",
              at: [81.5, 67],
              label: "1",
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [80.5, 62.5],
            },
          ],
          arrows: [
            {
              from: [80, 69],
              to: [80.5, 62.5],
            },
          ],
          focus: "direBotT1",
        },
      ],
    },
  ],
};

export default hero;
