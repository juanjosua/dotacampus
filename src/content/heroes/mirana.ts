import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "mirana",
  role: "pos4",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A roaming support who starts fights from far away. Sacred Arrow stuns longer the farther it flies, Leap jumps you forward, Starstorm damages everyone near you, and Moonlight Shadow turns your whole team invisible.",
  curve: { early: 3, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Sacred Arrow + Leap", why: "You can stun a laning enemy from the fog and jump in for the kill." },
    { at: "Level 6", what: "Moonlight Shadow", why: "Your whole team can walk into a fight unseen, or escape a lost one." },
    { at: "~7 min", what: "Urn of Shadows", why: "Every kill you take part in charges it; it heals allies and finishes enemies." },
  ],
  teamfight: {
    target: "A hero standing still: a channelling support, or a carry farming without vision.",
    position: "To the side of the fight, out of sight, with a clear line for the arrow.",
    commit: "Arrow first, then Leap in with Starstorm. Use Moonlight Shadow to start a fight or to save your team.",
  },
  strongAgainst: [
    { hero: "crystal_maiden", why: "A long arrow interrupts Freezing Field." },
    { hero: "sniper", why: "He stands still at the back: an easy arrow target." },
  ],
  weakAgainst: [
    { hero: "phantom_lancer", why: "Illusions block your arrow and hide the real hero." },
  ],
  synergies: [
    { hero: "bloodseeker", why: "Your arrow holds the target while Rupture and Thirst do the rest." },
    { hero: "pudge", why: "Arrow plus Hook: two skillshots from two angles leave the enemy nowhere to step." },
  ],
  scenarios: [
    {
      id: "mirana-arrow-from-fog",
      title: "Sacred Arrow from the fog",
      situation: "5:00. The enemy carry stands next to their creeps in your top lane. They have not seen you leave mid.",
      takeaway: "A long arrow from an unexpected angle is the best stun you have. Shoot from the fog, then Leap in with your laner.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Find the angle",
          text: "Walk through your jungle to the side of the lane. The target is busy last hitting.",
          tokens: [
            { id: "mi", kind: "ally", hero: "mirana", at: "radTriangle" },
            { id: "o", kind: "ally", label: "3", at: [16, 31] },
            { id: "e1", kind: "enemy", label: "1", at: [16.5, 26] },
          ],
        },
        {
          title: "Shoot and Leap",
          text: "The arrow flies far, so the stun is long. Leap in and hit with your offlaner before it ends.",
          tokens: [{ id: "mi", kind: "ally", hero: "mirana", at: [18, 29] }],
          arrows: [{ from: "radTriangle", to: [16.5, 26] }],
          focus: [16.5, 26],
        },
      ],
    },
  ],
};

export default hero;
