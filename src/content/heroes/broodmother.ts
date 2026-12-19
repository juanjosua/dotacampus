import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "broodmother",
  role: "pos2",
  difficulty: "Hard",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A hero who fills the map with spiders. Spawn Spiderlings turns a dying enemy unit into spiderlings, Spin Web lets you move freely and invisibly through trees, Silken Bola slows and hurts a hero, and Insatiable Hunger gives you big damage and lifesteal for a short time.",
  curve: {
    early: 4,
    mid: 4,
    late: 2,
  },
  spikes: [
    {
      at: "Early game",
      what: "Power Treads",
      why: "The most common first item in public games.",
    },
    {
      at: "Mid game",
      what: "Manta Style and Black King Bar",
      why: "Common items to push and fight.",
    },
    {
      at: "Mid game",
      what: "Bloodthorn",
      why: "Common to kill heroes inside your webs.",
    },
  ],
  teamfight: {
    target: "The hero alone in your webs.",
    position: "Inside a web near trees, out of sight.",
    commit: "Bola the target, Insatiable Hunger, hit with your spiders, and walk out through the web.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "Spiders reach him before he can shoot them all.",
    },
    {
      hero: "drow_ranger",
      why: "She cannot escape your webs.",
    },
  ],
  weakAgainst: [
    {
      hero: "medusa",
      why: "Split Shot kills spiderlings.",
    },
    {
      hero: "earthshaker",
      why: "Echo Slam hurts more with every spider near.",
    },
  ],
  synergies: [
    {
      hero: "chen",
      why: "Many units push early.",
    },
    {
      hero: "lycan",
      why: "Wolves and spiders push every lane.",
    },
  ],
  scenarios: [
    {
      id: "brood-web-push",
      title: "Spiders push the lane",
      situation: "14:00. Their team is at your top lane. Their bottom T1 has a web next to it.",
      takeaway: "Spiders take towers fast. Push where they are not, and stay inside your web to escape.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "They are top",
          text: "Four enemies push your top lane.",
          tokens: [
            {
              id: "bm",
              kind: "ally",
              at: [70, 66],
              hero: "broodmother",
            },
            {
              id: "sp",
              kind: "allyCreeps",
              at: [72, 68],
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [16, 32],
            },
            {
              id: "e2",
              kind: "enemy",
              label: "2",
              at: [18, 30],
            },
            {
              id: "e3",
              kind: "enemy",
              label: "3",
              at: [17, 35],
            },
          ],
        },
        {
          title: "Walk to the tower",
          text: "Walk with your spiders to their bottom T1.",
          tokens: [
            {
              id: "bm",
              kind: "ally",
              at: [78, 64],
              hero: "broodmother",
            },
            {
              id: "sp",
              kind: "allyCreeps",
              at: [80, 62],
            },
          ],
          arrows: [
            {
              from: [72, 68],
              to: [80, 62],
            },
          ],
          focus: "direBotT1",
        },
        {
          title: "Leave through the web",
          text: "Tower down. Walk back through the trees before they arrive.",
          tokens: [
            {
              id: "bm",
              kind: "ally",
              at: [70, 66],
              hero: "broodmother",
            },
          ],
          arrows: [
            {
              from: [78, 64],
              to: [70, 66],
              tone: "ally",
            },
          ],
          focus: [70, 66],
        },
      ],
    },
  ],
};

export default hero;
