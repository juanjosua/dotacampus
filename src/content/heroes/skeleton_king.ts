import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "skeleton_king",
  role: "pos1",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-18" },
  identity: "A tough melee carry with a stun, big critical hits and a second life. Simple to play; your main job is to be in the fight and not run out of mana for Reincarnation.",
  curve: { early: 3, mid: 4, late: 4 },
  spikes: [
    { at: "Level 1", what: "Wraithfire Blast", why: "A ranged stun that wins early trades and secures kills with your support." },
    { at: "Level 6", what: "Reincarnation", why: "You can now play aggressively: dying once is not the end of the fight." },
    { at: "Mid game", what: "Blink Dagger or a mobility item", why: "WK has no gap closer; reaching targets is your biggest problem." },
    { at: "Mid game", what: "Black King Bar", why: "Stops enemies from kiting and disabling you before you reach them." },
  ],
  teamfight: {
    target: "The closest dangerous core; you want long fights.",
    position: "In front, walking into the enemy so they waste spells on you.",
    commit: "Commit early when Reincarnation is ready; play safer when it is on cooldown.",
  },
  strongAgainst: [{ hero: "lina", why: "She often spends her burst on your first life." }],
  weakAgainst: [{ hero: "lion", why: "Mana Drain can leave you without mana for Reincarnation." }],
  synergies: [{ hero: "crystal_maiden", why: "Mana aura keeps Reincarnation available more often." }],
  scenarios: [
    {
      id: "wk-reincarnation-mana",
      title: "Is Reincarnation ready? Check mana first",
      situation: "18:00. You are about to join a fight, but you used Wraithfire Blast twice.",
      takeaway: "Reincarnation needs mana. Look at your mana bar before diving: no mana means no second life.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Low mana before the fight", text: "You want to dive, but your mana is below the Reincarnation cost.", tokens: [{ id: "wk", kind: "ally", hero: "skeleton_king", at: [45.8, 54.8] }, { id: "e2", kind: "enemy", label: "2", at: [50.7, 48.5] }, { id: "e4", kind: "enemy", label: "4", at: [52.6, 51.5] }] },
        { title: "Wait for your team", text: "Let your initiator start. You follow up once enemies have used their disables.", tokens: [{ id: "a3", kind: "ally", label: "3", at: [49.2, 53.3] }, { id: "wk", kind: "ally", hero: "skeleton_king", at: [46.4, 54.2] }], arrows: [{ from: [45.8, 54.8], to: [46.4, 54.2] }] },
      ],
    },
    {
      id: "wk-stun-kill",
      title: "Wraithfire Blast for lane kills",
      situation: "3:00. The enemy offlaner is low and stands near your support.",
      takeaway: "Your stun plus your support's spells is a kill at level 2–3. Throw it when your support is already in range.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-18" },
      steps: [
        { title: "Enemy is in range", text: "Enemy offlaner is low and close to your support.", tokens: [{ id: "wk", kind: "ally", hero: "skeleton_king", at: [76.5, 80.3] }, { id: "s5", kind: "ally", label: "5", at: [74.9, 74.6] }, { id: "e3", kind: "enemy", label: "3", at: [77.3, 70.7] }] },
        { title: "Stun and hit", text: "Stun, walk up, hit. Your support follows with their disable.", tokens: [{ id: "wk", kind: "ally", hero: "skeleton_king", at: [76, 73.3] }], focus: [77.3, 70.7] },
      ],
    },
  ],
};

export default hero;
