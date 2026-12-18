import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "earthshaker",
  role: "pos4",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A disable-heavy support. Fissure blocks paths and stuns, Enchant Totem triggers Aftershock stuns, and Echo Slam wins fights when enemies are grouped.",
  curve: { early: 3, mid: 5, late: 4 },
  spikes: [
    { at: "Level 1–3", what: "Fissure", why: "Block enemy escapes for kills." },
    { at: "Level 6", what: "Echo Slam", why: "Huge damage when enemies are grouped." },
    { at: "Mid game", what: "Blink Dagger", why: "Lets you start fights from out of sight." },
  ],
  teamfight: {
    target: "Groups of enemies, especially near creeps or illusions.",
    position: "Hidden near the fight, ready to blink.",
    commit: "Blink and Echo when several enemies are close together.",
  },
  strongAgainst: [{ hero: "juggernaut", why: "Echo Slam punishes healing wards and grouped units." }],
  weakAgainst: [{ hero: "lion", why: "Hex can stop you before you blink in." }],
  synergies: [{ hero: "lina", why: "Your stuns line up her Light Strike Array." }],
  scenarios: [
    {
      id: "es-fissure-block",
      title: "Fissure to block escapes",
      situation: "6:00. The enemy mid runs back to their tower after a gank.",
      takeaway: "Cast Fissure ahead of the enemy so they are blocked, not just stunned.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Predict the escape", text: "The enemy runs toward their tower.", tokens: [{ id: "es", kind: "ally", hero: "earthshaker", at: [43.6, 51.9] }, { id: "em", kind: "enemy", label: "2", at: [49, 48.4] }], arrows: [{ from: [49, 48.4], to: [50.4, 47.1], tone: "enemy" }] },
        { title: "Block", text: "Fissure in front of them. Your mid follows for the kill.", tokens: [{ id: "es", kind: "ally", hero: "earthshaker", at: [45.5, 51.8] }], focus: [50.4, 47.1] },
      ],
    },
    {
      id: "es-echo-slam-blink",
      title: "Blink Echo Slam",
      situation: "20:00. Enemies group around their Tormentor.",
      takeaway: "Echo Slam needs grouped enemies. Wait for them to bunch up, then blink in.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Watch from the fog", text: "Enemies stand close together at the Tormentor.", tokens: [{ id: "es", kind: "ally", hero: "earthshaker", at: [23.6, 26.5] }, { id: "e1", kind: "enemy", label: "1", at: [12.6, 17.2] }, { id: "e3", kind: "enemy", label: "3", at: [14.7, 15.7] }, { id: "e4", kind: "enemy", label: "4", at: [11.4, 19.4] }] },
        { title: "Blink and Echo", text: "Blink into the middle and Echo Slam.", tokens: [{ id: "es", kind: "ally", hero: "earthshaker", at: [12.6, 17.2] }], arrows: [{ from: [23.6, 26.5], to: [12.6, 17.2] }], focus: [12.6, 17.2] },
      ],
    },
  ],
};

export default hero;
