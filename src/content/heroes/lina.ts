import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "lina",
  role: "pos2",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A ranged magic damage dealer. Dragon Slave and Light Strike Array win lanes and fights, Laguna Blade finishes heroes, and Fiery Soul makes her fast and quick to attack.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–4", what: "Dragon Slave + Light Strike Array", why: "Strong burst for kills on enemy mid and side lanes." },
    { at: "Level 6", what: "Laguna Blade", why: "Big single-target burst; look for rotations." },
    { at: "Mid game", what: "Black King Bar or defensive item", why: "Lina is fragile; she needs to survive to deal damage." },
  ],
  teamfight: {
    target: "Enemies grouped in a line or stunned by your teammates.",
    position: "At max range, behind your frontliners.",
    commit: "Land Light Strike Array after a teammate's stun, then follow with Dragon Slave and Laguna Blade.",
  },
  strongAgainst: [{ hero: "dragon_knight", why: "Magic damage goes through his armor." }],
  weakAgainst: [{ hero: "axe", why: "Blink + Berserker's Call can catch and kill her quickly." }],
  synergies: [{ hero: "earthshaker", why: "Fissure and Echo Slam make Light Strike Array easy to land." }],
  scenarios: [
    {
      id: "lina-lsa-combo",
      title: "Landing Light Strike Array",
      situation: "5:00. The enemy mid walks towards a creep for a last hit.",
      takeaway: "Aim Light Strike Array where the enemy will be, not where they are, or combine it with a teammate's stun.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Predict the movement", text: "The enemy walks towards the low creep.", tokens: [{ id: "l", kind: "ally", hero: "lina", at: [44.5, 52.8] }, { id: "em", kind: "enemy", label: "2", at: [50.4, 47.1] }, { id: "ew", kind: "enemyCreeps", at: [47.2, 50.1] }], arrows: [{ from: [50.4, 47.1], to: [48.1, 49.2], tone: "enemy" }] },
        { title: "Cast ahead", text: "Cast on the spot near the creep, then Dragon Slave while they are stunned.", tokens: [{ id: "l", kind: "ally", hero: "lina", at: [44.9, 52.4] }], focus: [48.1, 49.2] },
      ],
    },
    {
      id: "lina-rotate-with-rune",
      title: "Lina rotation after a rune",
      situation: "8:00. You take a rune, and the enemy offlaner is low in your offlane.",
      takeaway: "Lina's burst plus a rune makes a fast rotation. Push your wave first, then go.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Take rune, push wave", text: "Clear your wave, then move.", tokens: [{ id: "l", kind: "ally", hero: "lina", at: "runeTop" }, { id: "e1", kind: "enemy", label: "1", at: [17.3, 29.4] }, { id: "o", kind: "ally", label: "3", at: [10.7, 32.2] }] },
        { title: "Burst together", text: "Stun with your offlaner and burst the target.", tokens: [{ id: "l", kind: "ally", hero: "lina", at: [11.6, 26.4] }], arrows: [{ from: "runeTop", to: [11.6, 26.4] }], focus: [17.3, 29.4] },
      ],
    },
  ],
};

export default hero;
