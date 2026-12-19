import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Whip and dagger lane",
    "goal": "Harass the enemy laners with Impalement Arts and keep your carry safe.",
    "loop": "Throw Impalement Arts at an enemy who walks up, and whip them with Tame the Beasts when they come close.",
    "tips": [
      "Magic Wand (pros: about 9 minutes) helps you survive harass.",
      "Tame the Beasts frightens enemies.",
      "Escape Act saves an ally who is about to die."
    ],
    "avoid": "Walking forward alone. You are slow and easy to kill early.",
    "ahead": "Rotate to mid and kill the enemy mid with your carry or mid.",
    "behind": "Stay near your tower and stack camps for your carry."
  },
  {
    "title": "Wheel of Wonder fights",
    "goal": "Wheel of Wonder at level 6 and Arcane Boots (pros: about 13 minutes).",
    "loop": "Join your team for fights and roll the wheel where enemies stand together.",
    "tips": [
      "Enemies who face the wheel stop.",
      "Damage frees them, so wait before you hit.",
      "Escape Act the ally they focus."
    ],
    "avoid": "Rolling the wheel where few enemies stand. Wait for them to group.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers and save allies with Escape Act."
  },
  {
    "title": "Blink Dagger wheel",
    "goal": "Blink Dagger (pros: about 27 minutes) to place Wheel of Wonder well.",
    "loop": "Blink to the side, roll the wheel into the group, and let your team follow up.",
    "tips": [
      "Eul's Scepter and Force Staff are common next items.",
      "Stand where the wheel catches many.",
      "Keep Escape Act for your carry."
    ],
    "avoid": "Using the wheel and Escape Act on the same ally fight. Save one for later.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and roll the wheel on the ramp."
  },
  {
    "title": "Late game tricks",
    "goal": "Keep Wheel of Wonder and Escape Act ready for the big fight.",
    "loop": "Stay behind your team, wheel their group, and save your carry.",
    "tips": [
      "Keep buyback gold if you can.",
      "Aeon Disk is common to survive.",
      "Ward before fights."
    ],
    "avoid": "Dying first before you cast the wheel. Stay behind your team until they group.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and wheel them on the ramp."
  }
];

export default timeline;
