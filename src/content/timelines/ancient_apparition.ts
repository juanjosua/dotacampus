import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Chilling Touch and Cold Feet lane",
    "goal": "Harass the enemy laners from far, protect your carry, and stun with Cold Feet.",
    "loop": "Hit the enemy with Chilling Touch for extra damage from range. Cold Feet a hero who stays near; it stuns if they do not walk away.",
    "tips": [
      "Boots of Speed (pros: about 8 minutes).",
      "Ice Vortex slows and makes enemies take more magic damage.",
      "Cold Feet works best after a teammate stuns or slows the hero."
    ],
    "avoid": "Standing in front of your creeps. Ancient Apparition is slow and fragile.",
    "ahead": "Rotate to mid with Cold Feet and Ice Vortex.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Ice Blast and fights",
    "goal": "Arcane Boots or Tranquil Boots (pros: about 16 minutes) and wards around the map.",
    "loop": "Ward before fights, Ice Vortex the group, and Ice Blast where the fight is; it stops healing and kills low heroes.",
    "tips": [
      "Ice Blast can be cast from anywhere on the map.",
      "Heroes under a set health are killed by Ice Blast.",
      "Ice Blast stops all healing; use it on heroes who heal a lot."
    ],
    "avoid": "Casting Ice Blast too late, after the fight is lost.",
    "ahead": "Help your team take towers and Ice Blast heroes who defend.",
    "behind": "Defend near your towers and Ice Blast the group that dives."
  },
  {
    "title": "Glimmer Cape and safe casting",
    "goal": "Glimmer Cape (pros: about 26 minutes) and Blink Dagger (about 29) to stay alive.",
    "loop": "Stand at the back, Ice Blast the fight, and Glimmer yourself or an ally who is focused.",
    "tips": [
      "Glimmer Cape makes you invisible and resists magic.",
      "Ward around Roshan before the fight.",
      "Cold Feet a hero who tries to run."
    ],
    "avoid": "Walking into fog alone to ward.",
    "ahead": "Take Roshan with your team and Ice Blast their group.",
    "behind": "Defend high ground and Ice Blast them on the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Solar Crest and Force Staff (pros: about 31-39 minutes) to help your carry.",
    "loop": "Ward, walk with your team, Ice Blast every fight, and save your carry with Force Staff.",
    "tips": [
      "Keep buyback gold.",
      "Ice Blast their carry when they are low."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Ice Blast them on the ramp."
  }
];

export default timeline;
