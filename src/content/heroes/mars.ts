import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "mars",
  role: "pos3",
  difficulty: "Medium",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A frontline initiator who traps enemies. Spear of Mars pins heroes to trees, Bulwark blocks damage from the front, and Arena of Blood locks a fight in place.",
  curve: { early: 3, mid: 4, late: 4 },
  spikes: [
    { at: "Level 1–3", what: "Spear of Mars", why: "Pin enemies to trees for lane kills." },
    { at: "Level 6", what: "Arena of Blood", why: "Trap enemies so your team can finish them." },
    { at: "Mid game", what: "Blink Dagger or Black King Bar", why: "Start fights from unexpected angles." },
  ],
  teamfight: {
    target: "Groups of enemies inside a small space.",
    position: "Front, facing enemies with Bulwark.",
    commit: "Cast Arena when your team can deal damage inside it.",
  },
  strongAgainst: [{ hero: "juggernaut", why: "Bulwark blocks his attacks from the front." }],
  weakAgainst: [{ hero: "lina", why: "Magic damage goes around Bulwark." }],
  synergies: [{ hero: "lina", why: "Arena holds enemies still for her spells." }],
  scenarios: [
    {
      id: "mars-spear-tree",
      title: "Spear of Mars into trees",
      situation: "4:00. The enemy carry stands near trees.",
      takeaway: "Look for walls and trees behind your target before throwing Spear. Pinning stuns them; missing only pushes them.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Line up the throw", text: "Stand so the target is between you and the trees.", tokens: [{ id: "ma", kind: "ally", hero: "mars", at: [14, 25.8] }, { id: "e1", kind: "enemy", label: "1", at: [13.3, 19.6] }] },
        { title: "Pin them", text: "Throw. They are stuck; your support follows.", tokens: [{ id: "ma", kind: "ally", hero: "mars", at: [14.2, 22.6] }], arrows: [{ from: [14, 25.8], to: [14.3, 19.4] }], focus: [13.6, 19.4] },
      ],
    },
    {
      id: "mars-arena-fight",
      title: "Arena of Blood in a teamfight",
      situation: "22:00. Enemies chase your support into a narrow path.",
      takeaway: "Arena works best on several enemies in a tight space. Cast it to trap them, not to save yourself.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Enemies chase", text: "Three enemies follow your support into the jungle.", tokens: [{ id: "ma", kind: "ally", hero: "mars", at: [42, 63] }, { id: "s5", kind: "ally", label: "5", at: [47, 64.6] }, { id: "e1", kind: "enemy", label: "1", at: [50.2, 60] }, { id: "e2", kind: "enemy", label: "2", at: [52.1, 61.1] }] },
        { title: "Lock them in", text: "Arena traps them; your team turns and fights.", tokens: [{ id: "ma", kind: "ally", hero: "mars", at: [49.8, 61.8] }], focus: [50.7, 60.8] },
      ],
    },
  ],
};

export default hero;
