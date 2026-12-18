import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "axe",
  role: "pos3",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "The classic initiator. Blink in, Berserker's Call forces enemies to hit you, Counter Helix punishes them for it, and Culling Blade executes low heroes.",
  curve: { early: 3, mid: 5, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Battle Hunger + Counter Helix", why: "Win lane trades and deny the enemy carry's farm." },
    { at: "~12–15 min", what: "Blink Dagger", why: "Your real power spike: you can now start fights anywhere." },
    { at: "Mid game", what: "Black King Bar or defensive item", why: "Survive while you hold enemies in Berserker's Call." },
  ],
  teamfight: {
    target: "Groups of enemies or their key core.",
    position: "Hidden near the fight, ready to blink.",
    commit: "Blink in when several enemies stand together and your team is close enough to follow.",
  },
  strongAgainst: [{ hero: "juggernaut", why: "Call stops him attacking freely; Culling Blade ends him." }],
  weakAgainst: [{ hero: "lina", why: "Long-range magic burst punishes Axe before he can reach her." }],
  synergies: [{ hero: "earthshaker", why: "Enemies pulled together by Call are perfect for Echo Slam." }],
  scenarios: [
    {
      id: "axe-blink-call",
      title: "The perfect Blink + Call",
      situation: "16:00. You just bought Blink Dagger. Enemies are grouped near their tower.",
      takeaway: "Blink in when you can hit at least two heroes and your team is close behind. A lone call with no follow-up is a dead Axe.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Wait in the fog", text: "Hide in trees until enemies stand close together.", tokens: [{ id: "ax", kind: "ally", hero: "axe", at: [41.6, 35.1] }, { id: "e1", kind: "enemy", label: "1", at: [51.5, 28.3] }, { id: "e4", kind: "enemy", label: "4", at: [51.8, 26.6] }, { id: "a2", kind: "ally", label: "2", at: [42.4, 37.3] }] },
        { title: "Blink and call", text: "Blink into the middle and call. Your team follows.", tokens: [{ id: "ax", kind: "ally", hero: "axe", at: [51.7, 27.5] }, { id: "a2", kind: "ally", label: "2", at: [47.9, 31.7] }], arrows: [{ from: [41.6, 35.1], to: [51.7, 27.5] }], focus: [51.7, 27.5] },
      ],
    },
    {
      id: "axe-culling-blade",
      title: "Culling Blade thresholds",
      situation: "20:00. An enemy is low after a fight.",
      takeaway: "Culling Blade kills heroes under its threshold instantly. Use it to finish low enemies and gain speed for your team.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Watch health bars", text: "The enemy support is under the Culling Blade threshold.", tokens: [{ id: "ax", kind: "ally", hero: "axe", at: [47.2, 50.1] }, { id: "e5", kind: "enemy", label: "5", at: [51.4, 47.9] }] },
        { title: "Execute", text: "Cull and chase the next target with the speed buff.", tokens: [{ id: "ax", kind: "ally", hero: "axe", at: [51.3, 48] }], focus: [51.4, 47.9] },
      ],
    },
  ],
};

export default hero;
