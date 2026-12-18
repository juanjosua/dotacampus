import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "juggernaut",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A safe, forgiving carry. Blade Fury makes you immune to magic and wins lane trades, Healing Ward keeps fights going, and Omnislash finishes them.",
  curve: { early: 3, mid: 4, late: 4 },
  spikes: [
    { at: "Level 1–3", what: "Blade Fury", why: "Spin on the enemy offlaner when they walk up; most early harass can't touch you." },
    { at: "Level 6", what: "Omnislash", why: "First real kill threat: look for heroes alone in your lane or the river." },
    { at: "First core item", what: "A farming item (e.g. Battle Fury or Maelstrom)", why: "Clears waves and camps faster so you hit later items on time." },
    { at: "~20 min", what: "Black King Bar or Manta Style", why: "Now you can fight through enemy disables." },
  ],
  teamfight: {
    target: "Squishy heroes standing alone: supports and ranged cores.",
    position: "At the edge of the fight, ready to step in after the enemy's stuns are used.",
    commit: "Use Omnislash when few enemy units are near the target, so every slash hits them.",
  },
  strongAgainst: [{ hero: "crystal_maiden", why: "Fragile and slow; Blade Fury ignores her spells." }],
  weakAgainst: [{ hero: "lion", why: "Hex and Earth Spike catch you as soon as Blade Fury ends." }],
  synergies: [{ hero: "crystal_maiden", why: "Her mana aura keeps Blade Fury and Healing Ward up." }],
  scenarios: [
    {
      id: "jugg-blade-fury-lane",
      title: "Blade Fury in lane: when to spin",
      situation: "4:00. The enemy offlaner walks up to hit you while your support is nearby.",
      takeaway: "Spin when the enemy is already committed in melee range, not to chase. Blade Fury is your escape too, so keep mana for it.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Wait for them to come close", text: "Let the enemy offlaner walk into you for a hit.", tokens: [{ id: "j", kind: "ally", hero: "juggernaut", at: [78, 80.9] }, { id: "e3", kind: "enemy", hero: "axe", at: [82, 72.7] }, { id: "s5", kind: "ally", label: "5", at: [77.7, 81.1] }] },
        { title: "Spin and stick", text: "Spin on them. Your support adds a stun. Stay on top of them until Blade Fury ends.", tokens: [{ id: "j", kind: "ally", hero: "juggernaut", at: [81, 73.3] }], focus: [82, 72.7] },
      ],
    },
    {
      id: "jugg-omnislash-target",
      title: "Omnislash: picking the right moment",
      situation: "24:00. A teamfight starts in the river; the enemy support is alone at the back.",
      takeaway: "Omnislash is strongest on an isolated target. Wait for enemy creeps and summons to die, or find the hero standing apart.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Look for isolation", text: "Most enemies are clumped with creeps. Their Pos 5 stands apart.", tokens: [{ id: "j", kind: "ally", hero: "juggernaut", at: [42.5, 53.5] }, { id: "e5", kind: "enemy", hero: "crystal_maiden", at: [50, 48] }, { id: "ec", kind: "enemyCreeps", at: [48.5, 49.5] }, { id: "e1", kind: "enemy", label: "1", at: [49.5, 51.5] }] },
        { title: "Slash the support", text: "Every slash hits the support. Then your team cleans up the rest.", tokens: [{ id: "j", kind: "ally", hero: "juggernaut", at: [50.5, 48.7] }], arrows: [{ from: [42.5, 53.5], to: [50.5, 48.7] }], focus: [50, 48] },
      ],
    },
  ],
};

export default hero;
