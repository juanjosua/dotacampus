import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "slark",
  role: "pos1",
  difficulty: "Hard",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A slippery carry who steals stats in every fight. Dark Pact removes debuffs and hurts enemies around you, Pounce leashes an enemy, Saltwater Shiv steals from your target, and Shadow Dance hides you and heals you fast.",
  curve: { early: 3, mid: 5, late: 4 },
  spikes: [
    { at: "~7 min", what: "Power Treads", why: "You can farm the jungle and pick off enemies." },
    { at: "~13 min", what: "Diffusal Blade", why: "Pros rush it: slow, burn mana and catch anyone you Pounce." },
    { at: "~23 min", what: "Aghanim's Scepter", why: "More mobility and damage: you fight in the middle of the enemy team." },
  ],
  teamfight: {
    target: "Supports and heroes without stuns.",
    position: "In the fog, waiting until the enemy's stuns are used.",
    commit: "Pounce a support, Dark Pact to remove slows, and Shadow Dance when you are focused.",
  },
  strongAgainst: [
    { hero: "crystal_maiden", why: "Dark Pact removes her Frostbite and you kill her alone." },
    { hero: "sniper", why: "Pounce reaches him at the back." },
  ],
  weakAgainst: [
    { hero: "axe", why: "Berserker's Call cannot be removed with Dark Pact." },
    { hero: "bloodseeker", why: "Thirst and Rupture find you even in Shadow Dance." },
  ],
  synergies: [
    { hero: "dazzle", why: "Grave keeps you alive while you steal stats." },
    { hero: "bounty_hunter", why: "Track gives gold for the kills you take." },
  ],
  scenarios: [
    {
      id: "slark-pounce-support",
      title: "Pounce the lonely support",
      situation: "15:00. An enemy support places a ward alone near your jungle entrance.",
      takeaway: "Slark wins the fights he picks. Wait for a lone target, Pounce, and leave before help arrives.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Wait in the fog",
          text: "Stay in the trees until the support turns their back to you.",
          tokens: [
            { id: "sl", kind: "ally", hero: "slark", at: [46, 66] },
            { id: "e5", kind: "enemy", label: "5", at: [50, 61] },
            { id: "wd", kind: "ward", at: [50.5, 60] },
          ],
        },
        {
          title: "Pounce and kill",
          text: "Pounce leashes them. Attack until they die, then walk back into the fog.",
          tokens: [{ id: "sl", kind: "ally", hero: "slark", at: [49.5, 62] }],
          arrows: [{ from: [46, 66], to: [49.5, 62] }],
          focus: [50, 61],
        },
      ],
    },
  ],
};

export default hero;
