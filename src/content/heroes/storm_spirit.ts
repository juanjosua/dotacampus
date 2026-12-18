import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "storm_spirit",
  role: "pos2",
  difficulty: "Hard",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A midlaner who flies across the map as lightning. Static Remnant leaves an exploding copy, Electric Vortex pulls an enemy to you, Overload makes your next attack explode, and Ball Lightning flies you anywhere for mana.",
  curve: { early: 4, mid: 5, late: 4 },
  spikes: [
    { at: "Level 1–5", what: "Static Remnant", why: "Remnant plus Overload wins trades in lane." },
    { at: "~8 min", what: "Power Treads", why: "Pros buy Treads first: more mana and attack speed for your Overloads." },
    { at: "~24 min", what: "Black King Bar", why: "You fly into the enemy back line and live." },
  ],
  teamfight: {
    target: "Supports and squishy heroes at the back.",
    position: "At the edge, flying in once the enemy's stuns are used.",
    commit: "Ball Lightning in, Vortex a support, and fly out when your mana runs low.",
  },
  strongAgainst: [
    { hero: "crystal_maiden", why: "You fly onto her and she cannot escape." },
    { hero: "sniper", why: "Ball Lightning reaches him anywhere." },
  ],
  weakAgainst: [
    { hero: "antimage", why: "Mana Break empties the mana you need to fly." },
    { hero: "lion", why: "Hex and Mana Drain catch you after landing." },
  ],
  synergies: [
    { hero: "magnataur", why: "Reverse Polarity groups enemies for you to fly in." },
    { hero: "witch_doctor", why: "Vortex holds targets in Death Ward." },
  ],
  scenarios: [
    {
      id: "storm-mana-to-fly-back",
      title: "Keep mana to fly back",
      situation: "20:00. You fly into the enemy jungle to kill a support. You have only a little more mana.",
      takeaway: "Ball Lightning costs a lot of mana. Never fly in without the mana to fly out.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Fly in",
          text: "The support farms alone. Fly in, Vortex and hit them.",
          tokens: [
            { id: "st", kind: "ally", hero: "storm_spirit", at: [44, 52] },
            { id: "e5", kind: "enemy", label: "5", at: "direJungle" },
          ],
          arrows: [{ from: [44, 52], to: [53, 32] }],
        },
        {
          title: "Fly out",
          text: "Their team comes. Fly back to your side right away with the mana you kept.",
          tokens: [
            { id: "st", kind: "ally", hero: "storm_spirit", at: [44, 52] },
            { id: "e2", kind: "enemy", label: "2", at: [57, 33] },
            { id: "e3", kind: "enemy", label: "3", at: [52, 27] },
          ],
          arrows: [{ from: [53, 32], to: [44, 52] }],
          focus: [44, 52],
        },
      ],
    },
  ],
};

export default hero;
