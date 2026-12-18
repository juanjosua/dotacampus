import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "puck",
  role: "pos2",
  difficulty: "Hard",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A slippery midlaner who starts fights and survives them. Illusory Orb damages and lets you teleport to it, Waning Rift silences around you, Phase Shift makes you briefly untouchable, and Dream Coil tethers enemies who get stunned if they leave.",
  curve: { early: 4, mid: 5, late: 3 },
  spikes: [
    { at: "Level 1–5", what: "Illusory Orb", why: "Orb hits the wave and the enemy mid at once, and doubles as your escape." },
    { at: "~14 min", what: "Witch Blade", why: "Your attacks deal real damage; you can kill supports alone." },
    { at: "~18 min", what: "Blink Dagger", why: "Blink into a group, Rift and Coil: the fight starts on your terms." },
  ],
  teamfight: {
    target: "A group of enemies: Dream Coil wants three or more inside it.",
    position: "On the edge, ready to Blink in once enemies stand together.",
    commit: "Blink, Waning Rift, Dream Coil, then Phase Shift and Orb out before you are stunned.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "Waning Rift and Coil keep him from reaching your back line." },
    { hero: "sniper", why: "Orb and Rift jump on him; he has no answer up close." },
  ],
  weakAgainst: [
    { hero: "axe", why: "Berserker's Call catches you before Phase Shift helps." },
    { hero: "nevermore", why: "Razes out-trade you in lane." },
  ],
  synergies: [
    { hero: "sand_king", why: "Coil and Epicenter together lock a whole team in place." },
    { hero: "earthshaker", why: "Dream Coil keeps enemies grouped for Echo Slam." },
  ],
  scenarios: [
    {
      id: "puck-coil-and-out",
      title: "Coil in, Phase out",
      situation: "20:00. The enemy team stands together near the top Roshan pit. You have Blink.",
      takeaway: "Your job is to start the fight and survive it. Use Phase Shift and Orb the moment the stuns come back.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Blink into the group",
          text: "Blink to the middle of the enemies. Waning Rift silences them; Dream Coil ties them in place.",
          tokens: [
            { id: "pu", kind: "ally", hero: "puck", at: [32, 37] },
            { id: "e1", kind: "enemy", label: "1", at: [30, 35] },
            { id: "e3", kind: "enemy", label: "3", at: [34, 35] },
            { id: "e5", kind: "enemy", label: "5", at: [32, 40] },
          ],
          arrows: [{ from: [38, 44], to: [32, 37] }],
          focus: [32, 37],
        },
        {
          title: "Phase and Orb away",
          text: "Phase Shift dodges the counter attack. Orb towards your team and jump to it.",
          tokens: [{ id: "pu", kind: "ally", hero: "puck", at: [39, 46] }, { id: "a1", kind: "ally", label: "1", at: [36, 42] }],
          arrows: [{ from: [32, 37], to: [39, 46] }],
        },
      ],
    },
  ],
};

export default hero;
