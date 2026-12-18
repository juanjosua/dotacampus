import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "queenofpain",
  role: "pos2",
  difficulty: "Medium",
  meta: {
    patch: "7.42",
    lastUpdated: "2026-12-19",
  },
  identity: "A fast midlaner who bursts heroes and blinks away. Shadow Strike poisons and slows, Blink teleports you a short distance, Scream of Pain hurts everyone around you, and Sonic Wave deals huge damage in a cone.",
  curve: {
    early: 4,
    mid: 5,
    late: 3,
  },
  spikes: [
    {
      at: "Level 1–5",
      what: "Shadow Strike + Scream",
      why: "Strong harass in lane; you win most trades.",
    },
    {
      at: "~9 min",
      what: "Power Treads",
      why: "Pros buy Treads first: more attack speed and mana.",
    },
    {
      at: "~18 min",
      what: "Kaya and Sange",
      why: "Your spells hit harder and you survive dives.",
    },
  ],
  teamfight: {
    target: "Enemies grouped in a line for Sonic Wave.",
    position: "To the side of the fight, ready to Blink in.",
    commit: "Blink in, Scream, Sonic Wave through the group, then Blink out.",
  },
  strongAgainst: [
    {
      hero: "sniper",
      why: "You Blink to him and burst him.",
    },
    {
      hero: "crystal_maiden",
      why: "Your combo kills her before she can cast.",
    },
  ],
  weakAgainst: [
    {
      hero: "bloodseeker",
      why: "Rupture punishes every Blink.",
    },
    {
      hero: "lion",
      why: "Hex stops you before you Blink away.",
    },
  ],
  synergies: [
    {
      hero: "magnataur",
      why: "Reverse Polarity lines them up for Sonic Wave.",
    },
    {
      hero: "tidehunter",
      why: "Ravage holds them in your cone.",
    },
  ],
  scenarios: [
    {
      id: "qop-blink-in-out",
      title: "Blink in, Blink out",
      situation: "16:00. The enemy supports stand together near their side of the river.",
      takeaway: "QoP survives by moving. Blink in for the damage, Blink out before they can stun you.",
      meta: {
        patch: "7.42",
        evergreen: true,
        lastUpdated: "2026-12-19",
      },
      steps: [
        {
          title: "Blink in",
          text: "Blink into the supports and Scream of Pain.",
          tokens: [
            {
              id: "qp",
              kind: "ally",
              at: [44, 52],
              hero: "queenofpain",
            },
            {
              id: "e4",
              kind: "enemy",
              label: "4",
              at: [50, 46],
            },
            {
              id: "e5",
              kind: "enemy",
              label: "5",
              at: [51, 45],
            },
          ],
          arrows: [
            {
              from: [44, 52],
              to: [50, 46.5],
            },
          ],
        },
        {
          title: "Wave and leave",
          text: "Sonic Wave both of them, then Blink back before their team arrives.",
          tokens: [
            {
              id: "qp",
              kind: "ally",
              at: [44, 52],
              hero: "queenofpain",
            },
            {
              id: "e1",
              kind: "enemy",
              label: "1",
              at: [55, 42],
            },
          ],
          arrows: [
            {
              from: [50, 46.5],
              to: [44, 52],
            },
          ],
          focus: [50, 46],
        },
      ],
    },
  ],
};

export default hero;
