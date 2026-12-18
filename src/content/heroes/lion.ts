import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "lion",
  role: "pos5",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A support with two disables. Earth Spike stuns in a line, Hex turns an enemy harmless, Mana Drain restores your mana, and Finger of Death deals huge single-target damage.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Earth Spike + Hex", why: "Two disables mean almost certain kills with an ally." },
    { at: "Level 6", what: "Finger of Death", why: "Burst damage to finish heroes." },
    { at: "Mid game", what: "Blink Dagger or Aether Lens", why: "Reach and disable key targets." },
  ],
  teamfight: {
    target: "The enemy's most dangerous hero.",
    position: "At the edge, out of enemy initiators' reach.",
    commit: "Hex the key target first, then Earth Spike others.",
  },
  strongAgainst: [{ hero: "skeleton_king", why: "Mana Drain can stop Reincarnation." }],
  weakAgainst: [{ hero: "axe", why: "Blink + Call catches you." }],
  synergies: [{ hero: "juggernaut", why: "Your disables hold targets for Omnislash." }],
  scenarios: [
    {
      id: "lion-hex-priority",
      title: "Who do I Hex?",
      situation: "20:00. Enemy Axe blinks into your team.",
      takeaway: "Hex the hero who decides the fight: initiators before they act, carries before they hit.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Initiator comes in", text: "Enemy Axe blinks in.", tokens: [{ id: "li", kind: "ally", hero: "lion", at: [45, 56.8] }, { id: "e3", kind: "enemy", hero: "axe", at: [45.6, 56.1] }, { id: "a1", kind: "ally", label: "1", at: [43.5, 54.5] }] },
        { title: "Hex him", text: "Hex Axe before his allies arrive.", tokens: [{ id: "li", kind: "ally", hero: "lion", at: [44.5, 55.3] }], focus: [45.6, 56.1] },
      ],
    },
    {
      id: "lion-earth-spike-line",
      title: "Earth Spike in a line",
      situation: "10:00. Enemies retreat in a line through a narrow path.",
      takeaway: "Line up Earth Spike to hit several enemies at once.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Enemies in a line", text: "Two enemies run in a line.", tokens: [{ id: "li", kind: "ally", hero: "lion", at: [40.7, 66.1] }, { id: "e2", kind: "enemy", label: "2", at: [46.6, 62.1] }, { id: "e4", kind: "enemy", label: "4", at: [48.6, 58.5] }] },
        { title: "Spike", text: "Cast along their path; both are stunned.", tokens: [{ id: "li", kind: "ally", hero: "lion", at: [43, 64.2] }], arrows: [{ from: [40.7, 66.1], to: [49.6, 57] }], focus: [47.8, 60.3] },
      ],
    },
  ],
};

export default hero;
