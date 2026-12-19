import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Frost Blast and Frost Shield lane",
    "goal": "Harass with Frost Blast, protect your carry with Frost Shield, and keep the lane in your favour.",
    "loop": "Frost Blast a hero near others; it hurts and slows everyone around them. Frost Shield your carry when the enemy trades with them.",
    "tips": [
      "Tranquil Boots (pros: about 9 minutes).",
      "Sinister Gaze pulls a hero toward you; your carry can hit them.",
      "Chain Frost at level 6 bounces between enemies many times."
    ],
    "avoid": "Standing in front of your creeps. Lich is slow and has no escape.",
    "ahead": "Rotate to mid with Sinister Gaze and Frost Blast.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Chain Frost fights",
    "goal": "Wards around the map and Chain Frost in every fight.",
    "loop": "Ward before fights, Frost Shield your front line, and Chain Frost when enemies stand close together.",
    "tips": [
      "Chain Frost bounces more when enemies are close.",
      "Frost Shield slows enemies near your ally.",
      "Sinister Gaze a hero into your team."
    ],
    "avoid": "Casting Chain Frost when only one hero is near.",
    "ahead": "Help your team take towers and ward ahead so nobody gets caught.",
    "behind": "Defend towers and Chain Frost the group that dives."
  },
  {
    "title": "Blink Dagger and team fights",
    "goal": "Blink Dagger (pros: about 26 minutes) to reach the best spot.",
    "loop": "Wait for the fight, blink in, Sinister Gaze a key hero, and Chain Frost the group.",
    "tips": [
      "Force Staff (pros: about 27 minutes) saves an ally.",
      "Ward around Roshan.",
      "Frost Shield your carry."
    ],
    "avoid": "Blinking in before their stuns are used.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Chain Frost them on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Aghanim's Scepter (pros: about 37 minutes) for a stronger Chain Frost.",
    "loop": "Ward, walk with your team, and Chain Frost the group.",
    "tips": [
      "Keep buyback gold.",
      "Glimmer Cape keeps you safe."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
