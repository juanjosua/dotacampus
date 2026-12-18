import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "witch_doctor",
  role: "pos5",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A hard support who heals, stuns and deals huge damage over time. Paralyzing Cask bounces between enemies and stuns each one, Voodoo Restoration heals allies around you, Maledict hurts more the more health the target has lost, and Death Ward channels a turret that shoots enemies.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Maledict + Paralyzing Cask", why: "A cask stun plus Maledict wins most lane fights; pros max Maledict first." },
    { at: "Level 6", what: "Death Ward", why: "A channelled turret: if the enemy cannot stop you, it kills whoever stays near it." },
    { at: "~15 min", what: "Arcane Boots", why: "Your spells cost a lot of mana; now you can use all of them every fight." },
  ],
  teamfight: {
    target: "Groups of enemies for the cask; heroes without a quick stun for Death Ward.",
    position: "Behind your team, near trees or high ground where divers cannot reach you easily.",
    commit: "Cask and Maledict first, then Death Ward once the enemy's stuns are used.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Paralyzing Cask bounces between his illusions and hits the real one again and again." },
    { hero: "morphling", why: "Maledict punishes his big health swings." },
  ],
  weakAgainst: [
    { hero: "puck", why: "Waning Rift and Dream Coil break your Death Ward channel." },
    { hero: "lion", why: "Hex stops the ward before it starts." },
  ],
  synergies: [
    { hero: "faceless_void", why: "Chronosphere holds enemies still while Death Ward shoots them." },
    { hero: "magnataur", why: "Reverse Polarity groups enemies for a cask that bounces between all of them." },
  ],
  scenarios: [
    {
      id: "wd-ward-after-the-stun",
      title: "Death Ward after the stuns",
      situation: "18:00. Your team fights the enemy near the bottom Roshan pit. Their offlaner still has a stun ready.",
      takeaway: "Death Ward is only strong if it keeps shooting. Cast it once the enemy's stuns are used, from behind your team.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Wait for the stun",
          text: "Cask and Maledict the group. Hold Death Ward while their offlaner is looking for you.",
          tokens: [
            { id: "wd", kind: "ally", hero: "witch_doctor", at: [58, 69] },
            { id: "a1", kind: "ally", label: "1", at: [62, 65] },
            { id: "e3", kind: "enemy", label: "3", at: [66, 64] },
            { id: "e1", kind: "enemy", label: "1", at: [64.5, 61] },
          ],
        },
        {
          title: "Ward once it is used",
          text: "Their offlaner stuns your carry instead. Now place Death Ward behind your team and channel.",
          tokens: [{ id: "e3", kind: "enemy", label: "3", at: [63.5, 64.5] }],
          arrows: [{ from: [66, 64], to: [62.5, 65], tone: "enemy" }, { from: [58, 69], to: [63, 63] }],
          focus: [63, 63],
        },
      ],
    },
  ],
};

export default hero;
