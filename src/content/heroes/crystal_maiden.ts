import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "crystal_maiden",
  role: "pos5",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A simple, powerful support. Crystal Nova slows, Frostbite roots, Arcane Aura gives the team mana, and Freezing Field deals big area damage.",
  curve: { early: 4, mid: 3, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Frostbite + Crystal Nova", why: "Strong lane harass and kills with your carry." },
    { at: "Level 6", what: "Freezing Field", why: "Huge damage if you are protected." },
    { at: "Mid game", what: "Glimmer Cape or Black King Bar", why: "Stay alive while channeling." },
  ],
  teamfight: {
    target: "Groups of enemies that are already disabled.",
    position: "Behind your team, safe from initiators.",
    commit: "Channel Freezing Field after enemies use their stuns.",
  },
  strongAgainst: [{ hero: "dragon_knight", why: "Frostbite keeps him from reaching your carry." }],
  weakAgainst: [{ hero: "axe", why: "Blink + Call kills her instantly." }],
  synergies: [{ hero: "earthshaker", why: "His stuns hold enemies inside Freezing Field." }],
  scenarios: [
    {
      id: "cm-frostbite-lane",
      title: "Frostbite for lane kills",
      situation: "2:00. The enemy offlaner walks too close to your carry.",
      takeaway: "Frostbite roots them in place; your carry can hit freely. Use it when the enemy commits, not before.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "They step up", text: "Enemy offlaner attacks your carry.", tokens: [{ id: "cm", kind: "ally", hero: "crystal_maiden", at: [74.2, 75.5] }, { id: "c", kind: "ally", label: "1", at: [76.5, 80.3] }, { id: "e3", kind: "enemy", label: "3", at: [75.3, 75.4] }] },
        { title: "Root them", text: "Frostbite; your carry hits them.", tokens: [{ id: "cm", kind: "ally", hero: "crystal_maiden", at: [75.2, 76.8] }], focus: [75.3, 75.4] },
      ],
    },
    {
      id: "cm-safe-freezing-field",
      title: "Freezing Field without dying",
      situation: "25:00. A teamfight starts and the enemy initiator has already blinked in.",
      takeaway: "Wait for the enemy's stuns to be used, then channel Freezing Field from a safe spot. Glimmer or BKB first if you can.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Wait at the edge", text: "Initiator jumps on your team. You hold back.", tokens: [{ id: "cm", kind: "ally", hero: "crystal_maiden", at: [42.9, 56.1] }, { id: "e3", kind: "enemy", label: "3", at: [45.8, 53.2] }, { id: "e1", kind: "enemy", label: "1", at: [47.2, 51.9] }] },
        { title: "Channel", text: "Use Glimmer, then channel. Your team keeps enemies in the field.", tokens: [{ id: "cm", kind: "ally", hero: "crystal_maiden", at: [45.4, 53.5] }], focus: [45.4, 53.5] },
      ],
    },
  ],
};

export default hero;
