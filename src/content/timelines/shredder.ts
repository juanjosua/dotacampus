import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Whirling Death offlane",
    "goal": "Take experience, harass with Whirling Death, and escape with Timber Chain.",
    "loop": "Timber Chain next to the enemy, Whirling Death them, and Chain away to a tree. Reactive Armor stacks armor and regen as you take hits.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Whirling Death cuts trees near you and lowers the enemy hero's main stat.",
      "Timber Chain needs a tree; check the trees around you before you go in."
    ],
    "avoid": "Chaining in where no trees are left to Chain out.",
    "ahead": "Kill the enemy support with Whirling Death and push the lane.",
    "behind": "Farm the camps near your lane with Whirling Death."
  },
  {
    "title": "Kaya and Sange and Chakram",
    "goal": "Kaya and Sange (pros: about 17 minutes) to be tough and cast more.",
    "loop": "Farm with Chakram and Whirling Death, then Chain into fights and hit everyone near you.",
    "tips": [
      "Chakram slows and hurts everyone inside it; pull it back for more damage.",
      "Reactive Armor makes you very hard to kill in long fights.",
      "Chakram costs mana every second; pull it back when the fight is over."
    ],
    "avoid": "Leaving Chakram out when you need mana for Timber Chain.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and fight in the trees, where you can escape."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar and Blink Dagger (pros: about 24-25 minutes).",
    "loop": "Blink or Chain into the group, Black King Bar, Chakram and Whirling Death.",
    "tips": [
      "Stand in the middle of the group; Reactive Armor grows with each hit.",
      "Chain out when they focus you.",
      "Fight near trees."
    ],
    "avoid": "Fighting in the open with no trees.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Chain onto heroes who climb."
  },
  {
    "title": "Late game tank",
    "goal": "Heart of Tarrasque (pros: about 32 minutes) to stay alive.",
    "loop": "Walk in front of your team, Chakram the group, and Chain away when low.",
    "tips": [
      "Keep buyback gold.",
      "Scythe of Vyse (pros: about 42 minutes) stops a key hero."
    ],
    "avoid": "Using all your mana on Chakram and having none to escape.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Chakram them on the ramp."
  }
];

export default timeline;
