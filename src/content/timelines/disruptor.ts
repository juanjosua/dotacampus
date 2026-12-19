import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thunder Strike lane",
    "goal": "Harass the enemy laners with Thunder Strike and keep your carry safe.",
    "loop": "Thunder Strike a hero; it hits them and everyone near them several times and gives vision. Glimpse sends a hero back to where they were a few seconds ago.",
    "tips": [
      "Boots of Speed (pros: about 7 minutes).",
      "Glimpse stops a hero who blinks or runs away.",
      "Kinetic Field traps heroes inside a ring."
    ],
    "avoid": "Standing in front of your creeps. Disruptor has no escape.",
    "ahead": "Rotate to mid with Glimpse and Kinetic Field.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Static Storm and fights",
    "goal": "Arcane Boots (pros: about 15 minutes) so your team has mana for fights.",
    "loop": "Kinetic Field the enemy group, then Static Storm inside it; it silences and hurts everyone in the area.",
    "tips": [
      "Kinetic Field and Static Storm together win fights.",
      "Glimpse a hero back into your team.",
      "Ward the enemy jungle before fights."
    ],
    "avoid": "Casting Static Storm where enemies can just walk out.",
    "ahead": "Help your team take towers and ward ahead so nobody gets caught.",
    "behind": "Defend towers with Kinetic Field and Static Storm on the attackers."
  },
  {
    "title": "Blink Dagger and big fields",
    "goal": "Blink Dagger (pros: about 25 minutes) to place Kinetic Field well.",
    "loop": "Wait for the fight, blink in, Kinetic Field the group, and Static Storm inside.",
    "tips": [
      "Blink after their big jumps are used.",
      "Ward around Roshan.",
      "Glimpse their carry if they jump away."
    ],
    "avoid": "Blinking in before their stuns are used.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and trap them on the ramp."
  },
  {
    "title": "Late game control",
    "goal": "Aghanim's Scepter (pros: about 39 minutes) for a stronger Static Storm.",
    "loop": "Ward, walk with your team, Kinetic Field and Static Storm the group.",
    "tips": [
      "Keep buyback gold.",
      "Glimpse a hero who teleports away."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and trap them on the ramp."
  }
];

export default timeline;
