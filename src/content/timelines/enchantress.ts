import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Impetus harass and creep army",
    "goal": "Harass from far with Impetus, keep your carry healthy, and take a big creep with Enchant.",
    "loop": "Hit the enemy with Impetus; it hurts more the farther they are from you. Enchant a big neutral creep to fight for you, or Enchant a hero to slow them.",
    "tips": [
      "Nature's Attendants heals you and allies near you.",
      "Untouchable slows the attacks of heroes who hit you.",
      "Enchanted creeps keep their spells; take one with a stun or aura."
    ],
    "avoid": "Standing close to the enemy. Impetus is strongest from far away.",
    "ahead": "Push the lane with your creeps and harass the enemy support.",
    "behind": "Stay back, heal your carry with Nature's Attendants, and ward."
  },
  {
    "title": "Creeps and pick offs",
    "goal": "Drum of Endurance (pros: about 16 minutes) to move fast with your team.",
    "loop": "Walk with a creep army, harass heroes from range with Impetus, and Enchant a hero who runs.",
    "tips": [
      "Impetus kills heroes who run from you.",
      "Heal your team in long fights.",
      "Ward the enemy jungle."
    ],
    "avoid": "Diving the enemy alone.",
    "ahead": "Take towers with your team and creeps.",
    "behind": "Defend towers and heal your team."
  },
  {
    "title": "Aghanim's Scepter and range",
    "goal": "Power Treads and Aghanim's Scepter (pros: about 23-27 minutes).",
    "loop": "Stand at the back, Impetus the enemy from far, and heal your team.",
    "tips": [
      "Dragon Lance (pros: about 30 minutes) gives more range.",
      "Untouchable stops carries from hitting you fast.",
      "Ward around Roshan."
    ],
    "avoid": "Being first in fights. Let a tough hero lead and take the stuns.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and hit them with Impetus as they climb."
  },
  {
    "title": "Late game range",
    "goal": "Hurricane Pike (pros: about 35 minutes) to keep heroes away.",
    "loop": "Hit from the back with Impetus, heal your team, and Hurricane Pike away from jumpers.",
    "tips": [
      "Keep buyback gold.",
      "Impetus hits hard from far."
    ],
    "avoid": "Getting caught by a jumper.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and hit them with Impetus as they climb the ramp."
  }
];

export default timeline;
