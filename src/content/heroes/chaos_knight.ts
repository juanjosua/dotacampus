import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "chaos_knight",
  role: "pos1",
  difficulty: "Easy",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A carry who wins fights with illusions and big hits. Chaos Bolt stuns for a random time, Reality Rift pulls you and an enemy together, Chaos Strike gives critical hits and lifesteal, and Phantasm creates strong illusions of you.",
  curve: {
    early: 3,
    mid: 5,
    late: 4,
  },
  spikes: [
    {
      at: "~6 min",
      what: "Power Treads",
      why: "Pros buy them first: attack speed and health for your lane.",
    },
    {
      at: "~12 min",
      what: "Armlet of Mordiggian",
      why: "Pros rush it: a big jump in damage and strength. You start killing heroes.",
    },
    {
      at: "Level 6",
      what: "Phantasm",
      why: "Three of you hit as hard as you do; one stun and the target is dead.",
    },
  ],
  teamfight: {
    target: "A support or carry you can stun and pull.",
    position: "At the edge, then Reality Rift in.",
    commit: "Phantasm, Reality Rift to the target, Chaos Bolt, and let the illusions finish them.",
  },
  strongAgainst: [
    {
      hero: "crystal_maiden",
      why: "Rift and Bolt kill her before she moves.",
    },
    {
      hero: "sniper",
      why: "Reality Rift pulls you right next to him.",
    },
  ],
  weakAgainst: [
    {
      hero: "earthshaker",
      why: "Echo Slam grows with every illusion.",
    },
    {
      hero: "sand_king",
      why: "Sand Storm and Epicenter wipe your illusions.",
    },
  ],
  synergies: [
    {
      hero: "dazzle",
      why: "Grave keeps you alive while your illusions fight.",
    },
    {
      hero: "magnataur",
      why: "Empower gives your illusions cleave.",
    },
  ],
  scenarios: [
    {
      id: "ck-phantasm-pickoff",
      title: "Phantasm, Rift, Bolt",
      situation: "17:00. The enemy support wards alone near their side of the bottom river.",
      takeaway: "Your illusions do the killing. Cast Phantasm first, then jump in with Reality Rift so all of you arrive together.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Cast Phantasm in the fog",
          text: "Create your illusions where the support cannot see them.",
          tokens: [
            {
              id: "ck",
              kind: "ally",
              at: [62, 70],
              hero: "chaos_knight",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [68, 63],
            },
            {
              id: "wd",
              kind: "ward",
              at: [68.5, 62],
            },
          ],
        },
        {
          title: "Rift and Bolt",
          text: "Reality Rift pulls you both together, Chaos Bolt stuns. Three of you hit until they die.",
          tokens: [
            {
              id: "ck",
              kind: "ally",
              at: [66.5, 65],
              hero: "chaos_knight",
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [67, 64],
            },
          ],
          arrows: [
            {
              from: [62, 70],
              to: [66.5, 65],
            },
          ],
          focus: [67, 64],
        },
      ],
    },
  ],
};

export default hero;
