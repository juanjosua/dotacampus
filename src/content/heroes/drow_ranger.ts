import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "drow_ranger",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A ranged carry who kills from far away. Frost Arrows slow, Multishot hits a cone of enemies, Gust silences and pushes enemies back, and Marksmanship gives your attacks a chance to deal big extra damage.",
  curve: { early: 3, mid: 4, late: 4 },
  spikes: [
    { at: "~7 min", what: "Power Treads + Falcon Blade", why: "You last hit and trade easily and can start taking towers with your team." },
    { at: "~16 min", what: "Dragon Lance", why: "More range: you hit from behind your front line where divers cannot reach." },
    { at: "~23 min", what: "Manta Style", why: "Illusions multiply your damage and Manta dispels silences and slows." },
  ],
  teamfight: {
    target: "Whatever is in range without stepping forward. Your damage matters only while you are alive.",
    position: "Behind your team, at maximum attack range.",
    commit: "Gust the first hero who dives you, then keep attacking. Never walk into the fight to reach a target.",
  },
  strongAgainst: [
    { hero: "juggernaut", why: "Frost Arrows kite him and Gust silences Omnislash before he can cast it." },
    { hero: "pudge", why: "You hit hard from a distance he must close slowly." },
  ],
  weakAgainst: [
    { hero: "phantom_lancer", why: "Illusions reach you from every side; Gust cannot push them all." },
    { hero: "axe", why: "Blink and Call catches you with no escape." },
  ],
  synergies: [
    { hero: "earthshaker", why: "Fissure keeps divers away from you." },
    { hero: "crystal_maiden", why: "Slows and her aura give you a safe lane and a strong early game." },
  ],
  scenarios: [
    {
      id: "drow-gust-the-diver",
      title: "Gust the diver, keep attacking",
      situation: "26:00. The enemy pushes your mid high ground. Their offlaner jumps towards you.",
      takeaway: "Your job is to keep attacking. Gust is your escape: use it on whoever reaches you first.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Stand at max range",
          text: "Attack from behind your tower and your team. Do not move forward to chase.",
          tokens: [
            { id: "dr", kind: "ally", hero: "drow_ranger", at: [21, 73] },
            { id: "a3", kind: "ally", label: "3", at: [26, 68] },
            { id: "e3", kind: "enemy", label: "3", at: [30, 64] },
            { id: "e1", kind: "enemy", label: "1", at: [32, 63] },
          ],
        },
        {
          title: "Gust and back off",
          text: "The offlaner jumps on you: Gust pushes and silences them. Step back one step and keep hitting.",
          tokens: [{ id: "e3", kind: "enemy", label: "3", at: [24, 70] }],
          arrows: [{ from: [30, 64], to: [23.5, 70.5], tone: "enemy" }, { from: [21, 73], to: [27, 67] }],
          focus: [24, 70],
        },
      ],
    },
  ],
};

export default hero;
