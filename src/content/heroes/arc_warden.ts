import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "arc_warden",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who copies himself. Flux slows and hurts a hero who stands alone, Magnetic Field protects allies inside it from attacks, Spark Wraith leaves a trap that hits the first enemy to come close, and Tempest Double makes a full copy of you with all your items.",
  curve: {
    early: 3,
    mid: 4,
    late: 4,
  },
  spikes: [
    {
      at: "Early game",
      what: "Hand of Midas",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Mjollnir",
      why: "Common to farm and push faster.",
    },
    {
      at: "Late game",
      what: "Bloodthorn",
      why: "Common to silence and kill heroes.",
    },
  ],
  teamfight: {
    target: "The hero who is alone; Flux hurts heroes away from allies.",
    position: "Behind your team, far from their divers.",
    commit: "Magnetic Field your team, drop Spark Wraiths where they walk, and use both copies to cast items.",
  },
  strongAgainst: [
    {
      hero: "antimage",
      why: "Flux and Spark Wraiths hit him alone.",
    },
    {
      hero: "sniper",
      why: "You outrange and outpush him.",
    },
  ],
  weakAgainst: [
    {
      hero: "spirit_breaker",
      why: "Charge kills you or your copy.",
    },
    {
      hero: "phantom_assassin",
      why: "She jumps on you fast.",
    },
  ],
  synergies: [
    {
      hero: "wisp",
      why: "Two heroes who push lanes across the map.",
    },
    {
      hero: "chen",
      why: "Many units push early.",
    },
  ],
  scenarios: [
    {
      id: "arc-double-push",
      title: "Push two lanes",
      situation: "20:00. The enemy team defends mid. The top and bottom lanes are open.",
      takeaway: "Tempest Double is a second you. Push a lane with each copy so they must split up.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They hold mid",
          text: "Five enemies stand at mid.",
          tokens: [
            {
              id: "aw",
              kind: "ally",
              at: [52, 70],
              hero: "arc_warden",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [50, 47],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [52, 46],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [49, 45],
            },
          ],
        },
        {
          title: "Make the copy",
          text: "Tempest Double. The copy teleports to the top lane.",
          tokens: [
            {
              id: "aw2",
              kind: "ally",
              at: [16, 40],
              hero: "arc_warden",
            },
          ],
          arrows: [
            {
              from: [52, 70],
              to: [16, 40],
              tone: "ally",
            },
          ],
          focus: [16, 40],
        },
        {
          title: "Push both",
          text: "You push bottom; the copy pushes top.",
          tokens: [
            {
              id: "aw",
              kind: "ally",
              at: [79, 66],
              hero: "arc_warden",
            },
            {
              id: "aw2",
              kind: "ally",
              at: "direTopT1",
              hero: "arc_warden",
            },
          ],
          focus: "direTopT1",
        },
      ],
    },
  ],
};

export default hero;
