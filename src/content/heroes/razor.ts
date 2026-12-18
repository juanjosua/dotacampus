import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "razor",
  role: "pos3",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A lane bully who steals damage. Plasma Field hurts and slows in a ring, Static Link drains the target's attack damage into yours, Storm Surge makes you fast, and Eye of the Storm strikes the weakest enemy nearby.",
  curve: { early: 5, mid: 4, late: 2 },
  spikes: [
    { at: "Level 2–4", what: "Static Link", why: "You steal the enemy carry's damage and win every trade." },
    { at: "~16 min", what: "Yasha", why: "Movement and attack speed: you chase down anyone you linked." },
    { at: "~25 min", what: "Black King Bar", why: "You can stay in the fight while the link drains." },
  ],
  teamfight: {
    target: "The enemy carry: Static Link takes their damage for you.",
    position: "Close to the enemy front line, where link and Plasma Field both reach.",
    commit: "Link the carry, stay in range while it drains, and let Eye of the Storm hit everyone low.",
  },
  strongAgainst: [
    { hero: "juggernaut", why: "Static Link drains his damage before he can farm items." },
    { hero: "phantom_lancer", why: "Plasma Field and Eye of the Storm kill illusions quickly." },
  ],
  weakAgainst: [
    { hero: "lion", why: "Hex breaks your link and leaves you helpless." },
  ],
  synergies: [
    { hero: "crystal_maiden", why: "Her slows keep the target inside your link range." },
    { hero: "bane", why: "Nightmare or Fiend's Grip holds the target while you drain them." },
  ],
  scenarios: [
    {
      id: "razor-link-the-carry",
      title: "Static Link the carry in lane",
      situation: "4:00. You play the top lane. The enemy carry walks up to last hit next to their support.",
      takeaway: "Link the hero whose damage matters, and stay in range until it has drained.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Pick the target",
          text: "The carry deals more damage than the support. That is the damage you want to steal.",
          tokens: [
            { id: "rz", kind: "ally", hero: "razor", at: [16, 30] },
            { id: "e1", kind: "enemy", label: "1", at: [16.5, 25] },
            { id: "e5", kind: "enemy", label: "5", at: [14, 23] },
            { id: "w", kind: "enemyCreeps", at: [16.2, 27.9] },
          ],
        },
        {
          title: "Link and stay close",
          text: "Static Link the carry and keep walking with them. When it ends, you hit twice as hard as they do.",
          tokens: [{ id: "rz", kind: "ally", hero: "razor", at: [16.5, 27] }, { id: "e1", kind: "enemy", label: "1", at: [17, 22] }],
          arrows: [{ from: [16, 30], to: [16.5, 27] }],
          focus: [17, 22],
        },
      ],
    },
  ],
};

export default hero;
