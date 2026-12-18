import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "bane",
  role: "pos5",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A support built around sleep and the longest single-target disable in the game. Brain Sap trades damage for healing, Nightmare puts a hero to sleep, Enfeeble weakens attackers, and Fiend's Grip holds one enemy for seconds.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 1–3", what: "Brain Sap", why: "It deals damage and heals you; you win almost every early trade." },
    { at: "Level 6", what: "Fiend's Grip", why: "One enemy hero is out of the fight while your team kills them." },
    { at: "~12 min", what: "Arcane Boots", why: "Your spells cost a lot. Mana lets you use all of them every fight." },
  ],
  teamfight: {
    target: "The enemy carry or the hero who would start the fight.",
    position: "Behind your front line, hidden until you can reach the target.",
    commit: "Fiend's Grip the most important enemy first; Nightmare the next one who runs at you.",
  },
  strongAgainst: [
    { hero: "juggernaut", why: "Wait out Blade Fury, then Fiend's Grip holds him for the whole channel." },
    { hero: "phantom_lancer", why: "Nightmare stops him before his illusions take over the fight." },
  ],
  weakAgainst: [
    { hero: "axe", why: "Berserker's Call interrupts Fiend's Grip and catches you up close." },
  ],
  synergies: [
    { hero: "pudge", why: "Hook, then Fiend's Grip: a caught hero rarely escapes." },
    { hero: "sand_king", why: "Fiend's Grip keeps the target inside Epicenter's pulses." },
  ],
  scenarios: [
    {
      id: "bane-grip-the-carry",
      title: "Fiend's Grip: who and when",
      situation: "24:00. The enemy team walks towards your mid tower. Their carry is in the middle of the group.",
      takeaway: "Grip the hero who wins the fight, and do it from a safe angle: the channel breaks if you get stunned.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Wait for the carry to commit",
          text: "Let their initiator jump first. Your team takes the stun, and the carry walks in to follow.",
          tokens: [
            { id: "ba", kind: "ally", hero: "bane", at: [36, 62] },
            { id: "e3", kind: "enemy", label: "3", at: [41, 56] },
            { id: "e1", kind: "enemy", label: "1", at: [44, 53] },
            { id: "a1", kind: "ally", label: "1", at: [39, 59] },
          ],
        },
        {
          title: "Grip from the side",
          text: "Step out of the trees and Grip the carry. Your team now fights four against four.",
          tokens: [{ id: "ba", kind: "ally", hero: "bane", at: [40, 57.5] }],
          arrows: [{ from: [36, 62], to: [40, 57.5] }],
          focus: [44, 53],
        },
      ],
    },
  ],
};

export default hero;
