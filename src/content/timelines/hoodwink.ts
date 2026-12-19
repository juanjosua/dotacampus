import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Acorn Shot and Bushwhack lane",
    "goal": "Harass with Acorn Shot and root heroes to trees with Bushwhack.",
    "loop": "Acorn Shot bounces between enemies; aim it at a hero near creeps. Bushwhack a hero standing near a tree to stun them.",
    "tips": [
      "Boots of Speed (pros: about 6 minutes).",
      "Scurry lets you walk through trees and dodge attacks.",
      "Sharpshooter at level 6 shoots a big arrow across the map."
    ],
    "avoid": "Using Bushwhack where no trees are close to the hero.",
    "ahead": "Rotate to mid and kill the enemy mid with Bushwhack and Sharpshooter.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Ganks in the trees",
    "goal": "Arcane Boots (pros: about 13 minutes) and Essence Distiller (about 17).",
    "loop": "Hide in trees, Bushwhack a hero near trees, and Sharpshooter them while they are stunned.",
    "tips": [
      "Sharpshooter takes time to charge; aim it after a stun.",
      "Scurry to escape through trees.",
      "Ward the enemy jungle."
    ],
    "avoid": "Charging Sharpshooter in the open.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Defend towers and Bushwhack heroes who dive."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger (pros: about 28 minutes) to place Bushwhack well.",
    "loop": "Stand in trees near the fight, Bushwhack the group near trees, and Sharpshooter.",
    "tips": [
      "Force Staff (pros: about 28 minutes) saves an ally.",
      "Ward around Roshan.",
      "Scurry to dodge hits."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Bushwhack them on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Glimmer Cape (pros: about 33 minutes) to stay alive.",
    "loop": "Ward, fight from the trees, and Sharpshooter their carry.",
    "tips": [
      "Keep buyback gold.",
      "Scythe of Vyse (pros: about 43 minutes) stops a key hero."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
