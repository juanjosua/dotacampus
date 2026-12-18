import type { HeroInput } from "@/schemas/guide.schema";

const hero: HeroInput = {
  id: "bounty_hunter",
  role: "pos4",
  difficulty: "Easy",
  meta: { patch: "7.42", lastUpdated: "2026-12-19" },
  identity: "A roaming hunter who earns gold for his team. Shuriken Toss stuns, Jinada steals gold and hits hard, Shadow Walk makes you invisible, and Track shows an enemy and gives gold to your team if they die.",
  curve: { early: 4, mid: 4, late: 3 },
  spikes: [
    { at: "Level 2–3", what: "Jinada + Shadow Walk", why: "Walk invisible into a lane and hit hard from behind." },
    { at: "Level 6", what: "Track", why: "Every tracked kill gives your whole team gold." },
    { at: "~8 min", what: "Tranquil Boots", why: "Pros buy them first: speed and health to roam the whole map." },
  ],
  teamfight: {
    target: "Heroes trying to escape: Track keeps them visible.",
    position: "Invisible near the fight, ready to attack.",
    commit: "Track the enemy carry before every fight; Shuriken Toss whoever runs.",
  },
  strongAgainst: [
    { hero: "riki", why: "Track shows him even when invisible." },
    { hero: "antimage", why: "Track shows him wherever he Blinks." },
  ],
  weakAgainst: [
    { hero: "bloodseeker", why: "Thirst finds you even when invisible." },
  ],
  synergies: [
    { hero: "slark", why: "Track gives gold for every kill he takes." },
    { hero: "mirana", why: "Two heroes who start fights by surprise." },
  ],
  scenarios: [
    {
      id: "bh-track-before-fight",
      title: "Track before every fight",
      situation: "16:00. Both teams meet around the bottom Roshan pit. You have Track ready.",
      takeaway: "Track the hero most likely to die or escape: the gold goes to your whole team.",
      meta: { patch: "7.42", evergreen: true, lastUpdated: "2026-12-19" },
      steps: [
        {
          title: "Pick the target",
          text: "The enemy support stands at the front. Track them invisible from the fog.",
          tokens: [
            { id: "bh", kind: "ally", hero: "bounty_hunter", at: [62, 67] },
            { id: "e5", kind: "enemy", label: "5", at: [64, 63] },
            { id: "e1", kind: "enemy", label: "1", at: [66, 60] },
          ],
        },
        {
          title: "Shuriken whoever runs",
          text: "The fight starts and the support runs. Shuriken Toss stuns them; your team takes the tracked kill.",
          tokens: [{ id: "e5", kind: "enemy", label: "5", at: [67, 62] }],
          arrows: [{ from: [64, 63], to: [67, 62], tone: "enemy" }, { from: [62, 67], to: [67, 62] }],
          focus: [67, 62],
        },
      ],
    },
  ],
};

export default hero;
