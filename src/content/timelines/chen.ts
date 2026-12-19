import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Creeps and pulls",
    "goal": "Take jungle creeps with Holy Persuasion, pull waves, and keep your carry safe.",
    "loop": "Take a big creep with a useful spell, pull the wave with it, and Penitence a hero your carry can hit.",
    "tips": [
      "Pick creeps with a stun, a slow or an aura.",
      "Send creeps to stack camps for your carry.",
      "Divine Favor heals your carry in lane."
    ],
    "avoid": "Losing your creeps by sending them alone into enemy heroes.",
    "ahead": "Push the enemy tower early with your creeps.",
    "behind": "Stack camps and keep your carry alive."
  },
  {
    "title": "Creep army push",
    "goal": "Push towers with your creeps while the enemy heroes are weak.",
    "loop": "Gather your creeps with your team, push a tower, and Penitence the hero who defends.",
    "tips": [
      "Your creeps are strong early; push now.",
      "Hand of God heals every ally on the map.",
      "Solar Crest (pros: about 23 minutes) helps your carry."
    ],
    "avoid": "Waiting for the late game. Your creeps fall off.",
    "ahead": "Take towers and the enemy jungle.",
    "behind": "Defend towers with your creeps and Hand of God."
  },
  {
    "title": "Heals and auras",
    "goal": "Guardian Greaves (pros: about 28 minutes) and Vladmir's Offering (about 32).",
    "loop": "Stay with your team, send creeps first, and Hand of God when allies are low.",
    "tips": [
      "Take ancient creeps now; they are stronger.",
      "Penitence the hero who chases your carry.",
      "Divine Favor protects your front line."
    ],
    "avoid": "Using Hand of God too early, before your team takes damage.",
    "ahead": "Take Roshan with your creeps.",
    "behind": "Defend high ground and heal your team."
  },
  {
    "title": "Late game support",
    "goal": "Pipe of Insight (pros: about 33 minutes) to protect from magic.",
    "loop": "Walk with your team, send creeps in, and save Hand of God for the big fight.",
    "tips": [
      "Hand of God can turn a lost fight.",
      "Keep your creeps alive; they carry auras.",
      "Ward around Roshan."
    ],
    "avoid": "Dying first. Your heal decides the fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and heal through their push."
  }
];

export default timeline;
