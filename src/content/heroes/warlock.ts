import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "warlock",
  role: "pos5",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A support who wins big fights. Fatal Bonds links enemies so damage to one hits them all, Shadow Word heals an ally or hurts an enemy over time, Upheaval slows a large area, and Chaotic Offering drops a golem that stuns where it lands.",
  curve: { early: 3, mid: 5, late: 4 },
  spikes: [
    { at: "Level 2–3", what: "Shadow Word", why: "Heal your carry through harass, or keep damaging an enemy as they walk back." },
    { at: "Level 6", what: "Chaotic Offering", why: "A stun on a whole group plus a golem that fights for you." },
    { at: "~15 min", what: "Arcane Boots", why: "Enough mana to use every spell in every fight." },
  ],
  teamfight: {
    target: "A group of enemies standing close: Fatal Bonds and the golem hit them all.",
    position: "Behind your team, hidden until the enemy groups up.",
    commit: "Fatal Bonds first, then drop Chaotic Offering on the same group. Heal your carry with Shadow Word.",
  },
  strongAgainst: [
    { hero: "phantom_lancer", why: "The golem and Upheaval hold his illusions in place." },
    { hero: "sand_king", why: "Upheaval and the golem stop him from running after Epicenter." },
  ],
  weakAgainst: [
    { hero: "puck", why: "He silences you before the golem lands." },
  ],
  synergies: [
    { hero: "earthshaker", why: "Echo Slam on bonded enemies deals damage several times over." },
    { hero: "magnataur", why: "Reverse Polarity groups them; Fatal Bonds and the golem do the rest." },
  ],
  scenarios: [
    {
      id: "warlock-bonds-then-golem",
      title: "Bonds, then the golem",
      situation: "22:00. The enemy team pushes your top tier-one tower. They stand close together.",
      takeaway: "Fatal Bonds makes every spell your team casts count several times. Link first, then start the fight with the golem.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Link them",
          text: "From the fog, cast Fatal Bonds on the group. Now damage to one hurts all of them.",
          tokens: [
            { id: "wl", kind: "ally", hero: "warlock", at: [21, 48] },
            { id: "e1", kind: "enemy", label: "1", at: [16, 42] },
            { id: "e2", kind: "enemy", label: "2", at: [18, 43] },
            { id: "e4", kind: "enemy", label: "4", at: [16.5, 44.5] },
          ],
        },
        {
          title: "Drop the golem",
          text: "Chaotic Offering lands in the middle of the group and stuns them all. Your team jumps in.",
          tokens: [{ id: "a1", kind: "ally", label: "1", at: [17, 50] }],
          arrows: [{ from: [21, 48], to: [17, 43.5] }],
          focus: [17, 43.5],
        },
      ],
    },
  ],
};

export default hero;
