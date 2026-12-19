import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Illuminate and Chakra Magic lane",
    "goal": "Push and harass with Illuminate, give mana with Chakra Magic, and keep your carry safe.",
    "loop": "Charge Illuminate and release it at the wave and the enemy heroes behind it. Chakra Magic your carry or yourself for mana.",
    "tips": [
      "Tranquil Boots (pros: about 7 minutes).",
      "Illuminate hits everything in a line.",
      "Blinding Light pushes and blinds enemies."
    ],
    "avoid": "Charging Illuminate in front of the enemy. You stand still while you charge.",
    "ahead": "Rotate to mid and help push the tower.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Spirit Form and pushes",
    "goal": "Force Staff (pros: about 21 minutes) to save allies.",
    "loop": "Spirit Form lets you move while Illuminate charges; push lanes and harass from far.",
    "tips": [
      "Blinding Light pushes heroes away from your team.",
      "Chakra Magic keeps your cores casting.",
      "Ward the enemy jungle."
    ],
    "avoid": "Using Blinding Light to push enemies toward their team.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Defend towers with Illuminate on the wave."
  },
  {
    "title": "Team fights and saves",
    "goal": "Glimmer Cape (pros: about 31 minutes) to stay alive.",
    "loop": "Stand at the back, Illuminate the group, and Blinding Light heroes who jump on your team.",
    "tips": [
      "Force Staff an ally out of danger.",
      "Ward around Roshan.",
      "Chakra Magic your carry."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground with Illuminate on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Scythe of Vyse (pros: about 39 minutes) to stop a key hero.",
    "loop": "Ward, walk with your team, and Illuminate the group.",
    "tips": [
      "Keep buyback gold.",
      "Blinding Light saves allies."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
