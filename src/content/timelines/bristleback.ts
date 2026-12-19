import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Quill Spray offlane",
    "goal": "Harass with Quill Spray, take experience, and stay alive with Bristleback's damage block.",
    "loop": "Spam Quill Spray on the enemy and the wave; each hit adds more damage. Viscous Nasal Goo slows and lowers armor.",
    "tips": [
      "Power Treads or Phase Boots (pros: about 8 minutes).",
      "Turn your back to the enemy; Bristleback blocks damage from behind.",
      "Warpath makes you faster and hit harder with each spell."
    ],
    "avoid": "Facing the enemy when they hit you. You lose your damage block.",
    "ahead": "Push the lane and kill the enemy support with Quill Spray.",
    "behind": "Farm the camps near your lane with Quill Spray."
  },
  {
    "title": "Vanguard and Blade Mail",
    "goal": "Vanguard and Blade Mail (pros: about 9-14 minutes) to tank and fight.",
    "loop": "Walk in front of your team, spam Quill Spray and Goo, and turn your back to the enemy.",
    "tips": [
      "Blade Mail returns damage to heroes who hit you.",
      "Quill Spray hits harder each time it hits the same hero.",
      "Aghanim's Scepter (pros: about 21 minutes) adds more Goo."
    ],
    "avoid": "Chasing heroes too far.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and defend towers."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 28 minutes) to fight through stuns.",
    "loop": "Black King Bar, walk into the group, Quill Spray and Goo, and turn your back.",
    "tips": [
      "Lotus Orb (pros: about 26 minutes) reflects spells.",
      "Heart of Tarrasque (about 29) makes you very hard to kill.",
      "Quill Spray hits everyone near you."
    ],
    "avoid": "Using Black King Bar before they show their stuns.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and tank on the ramp."
  },
  {
    "title": "Late game tank",
    "goal": "Sange and Yasha (pros: about 28 minutes) or Orchid Malevolence (about 33) to fight longer.",
    "loop": "Walk in front of your team, spam Quill Spray on every hero near you, and keep your back to the heroes who hit you.",
    "tips": [
      "Keep buyback gold.",
      "Quill Spray the enemy support first; their health melts with stacks.",
      "Push lanes with Quill Spray between fights."
    ],
    "avoid": "Facing the enemy in fights. Your damage block only works from behind and the sides.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and tank on the ramp."
  }
];

export default timeline;
