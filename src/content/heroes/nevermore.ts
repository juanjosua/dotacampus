import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "nevermore",
  role: "pos2",
  difficulty: "Hard",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A midlaner who grows by collecting souls. Shadowraze hits at three distances in front of you, Feast of Souls stores damage, Presence of the Dark Lord lowers nearby enemies' armor, and Requiem of Souls fears and damages everyone around you.",
  curve: { early: 4, mid: 5, late: 3 },
  spikes: [
    { at: "Level 1–5", what: "Shadowraze", why: "Each hit stacks extra damage on the target. Three razes win most trades in lane." },
    { at: "~15 min", what: "Yasha and Kaya", why: "Your spells and attacks both hit hard; you can start taking fights." },
    { at: "~17 min", what: "Blink Dagger", why: "Blink into the middle of the enemy team and cast Requiem." },
  ],
  teamfight: {
    target: "As many enemies as possible inside Requiem's radius.",
    position: "Hidden behind your team until the enemy groups up.",
    commit: "Blink in and Requiem once the enemy is grouped, then raze whoever is still in front of you.",
  },
  strongAgainst: [
    { hero: "axe", why: "Razes and Requiem damage him before he can Blink and Call." },
    { hero: "pudge", why: "You out-trade him from range and razes punish missed hooks." },
  ],
  weakAgainst: [
    { hero: "faceless_void", why: "Chronosphere catches you before you can cast Requiem." },
    { hero: "earthshaker", why: "His stuns interrupt Requiem's cast." },
  ],
  synergies: [
    { hero: "earthshaker", why: "Echo Slam groups and stuns enemies; Requiem hits them all." },
    { hero: "sand_king", why: "Epicenter slows a group, giving you time to Blink and Requiem." },
  ],
  scenarios: [
    {
      id: "sf-raze-trade",
      title: "Raze the hero, not just the wave",
      situation: "3:00. You and the enemy mid both stand near your creeps. You have three razes ready.",
      takeaway: "Each raze on the same hero adds damage to the next one. Line up all three distances on one target.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Measure the distance",
          text: "The enemy steps up to last hit. Turn so they stand at one of your raze distances.",
          tokens: [
            { id: "sf", kind: "ally", hero: "nevermore", at: [45, 52.5] },
            { id: "e2", kind: "enemy", label: "2", at: [48, 49] },
            { id: "w", kind: "enemyCreeps", at: [47.5, 50.5] },
          ],
        },
        {
          title: "Three razes, one target",
          text: "Raze from each distance as they walk back. The third hit is the biggest; they leave lane or die.",
          tokens: [{ id: "e2", kind: "enemy", label: "2", at: [50.5, 47] }],
          arrows: [{ from: [48, 49], to: [50.5, 47], tone: "enemy" }],
          focus: [50.5, 47],
        },
      ],
    },
  ],
};

export default hero;
