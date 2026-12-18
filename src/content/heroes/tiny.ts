import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "tiny",
  role: "pos2",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A rock giant who bursts heroes down. Avalanche stuns an area, Toss throws the nearest unit onto a target, Tree Grab gives your attacks extra damage and splash, and Grow makes you bigger and stronger.",
  curve: { early: 4, mid: 5, late: 3 },
  spikes: [
    { at: "Level 3–4", what: "Avalanche + Toss", why: "Throw an enemy onto your Avalanche: the combo kills supports." },
    { at: "~14 min", what: "Blink Dagger", why: "Blink, Avalanche, Toss: a kill from out of nowhere." },
    { at: "~25 min", what: "Aghanim's Scepter", why: "Pros buy it next: you hit buildings and heroes even harder." },
  ],
  teamfight: {
    target: "Supports and squishy cores: your combo kills them in one go.",
    position: "In the fog, close enough to Blink.",
    commit: "Blink, Avalanche, Toss onto your team, then attack with your tree.",
  },
  strongAgainst: [
    { hero: "crystal_maiden", why: "Your combo kills her before she casts." },
    { hero: "sniper", why: "Blink and Toss reach him wherever he stands." },
  ],
  weakAgainst: [
    { hero: "puck", why: "Phase Shift and Orb dodge your combo." },
  ],
  synergies: [
    { hero: "magnataur", why: "Reverse Polarity holds them for your Avalanche." },
    { hero: "witch_doctor", why: "Toss enemies into Death Ward." },
  ],
  scenarios: [
    {
      id: "tiny-toss-to-tower",
      title: "Toss them under your tower",
      situation: "9:00. The enemy mid pushes your mid tower alone.",
      takeaway: "Toss throws the nearest unit: stand so the enemy is the closest one, then throw them to your tower.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Get close",
          text: "Walk up behind the enemy mid. Make sure they are the closest unit to you.",
          tokens: [
            { id: "ti", kind: "ally", hero: "tiny", at: [48, 52] },
            { id: "e2", kind: "enemy", label: "2", at: [46, 51.5] },
          ],
        },
        {
          title: "Avalanche, Toss",
          text: "Avalanche to stun, then Toss them back towards your tower. The tower and you finish them.",
          tokens: [{ id: "e2", kind: "enemy", label: "2", at: [42.5, 55] }],
          arrows: [{ from: [46, 51.5], to: [42.5, 55] }],
          focus: "radMidT1",
        },
      ],
    },
  ],
};

export default hero;
