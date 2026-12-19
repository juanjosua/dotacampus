import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dual Breath and Liquid Fire lane",
    "goal": "Harass the enemy laners with Dual Breath and Liquid Fire, and keep your carry safe.",
    "loop": "Dual Breath hits a cone of fire and ice; aim it at heroes behind their wave. Liquid Fire burns the hero you hit and slows their attacks.",
    "tips": [
      "Arcane Boots (pros: about 12 minutes).",
      "Ice Path stuns everyone in a line after a short delay.",
      "Liquid Fire also burns towers; hit towers with it."
    ],
    "avoid": "Missing Ice Path. Aim it where the hero will be, not where they are.",
    "ahead": "Push the tower with Liquid Fire and rotate to mid.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Macropyre and tower pushes",
    "goal": "Wards around the map and Macropyre in every fight.",
    "loop": "Ward before fights, Ice Path the group, and Macropyre where they stand; it burns the ground for a long time.",
    "tips": [
      "Macropyre is strongest in narrow places such as ramps and jungle paths.",
      "Liquid Fire takes towers fast; push with your team.",
      "Dual Breath the group after Ice Path."
    ],
    "avoid": "Casting Macropyre where enemies can walk out of it right away.",
    "ahead": "Take towers with your team; Liquid Fire hits buildings hard.",
    "behind": "Defend towers with Macropyre on the attackers."
  },
  {
    "title": "Force Staff and team fights",
    "goal": "Force Staff (pros: about 24 minutes) to save yourself and allies.",
    "loop": "Stand at the back, Ice Path the group, Macropyre, and Force Staff away from jumpers.",
    "tips": [
      "Aether Lens (pros: about 27 minutes) gives more range.",
      "Ward around Roshan.",
      "Ice Path stops heroes who run."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan and push high ground with Macropyre.",
    "behind": "Defend high ground; Macropyre on the ramp burns everyone who climbs."
  },
  {
    "title": "Late game support",
    "goal": "Solar Crest (pros: about 28 minutes) and Blink Dagger (about 35).",
    "loop": "Ward, walk with your team, Ice Path and Macropyre the group.",
    "tips": [
      "Keep buyback gold.",
      "Aghanim's Scepter (pros: about 39 minutes) makes Macropyre stronger."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Macropyre on the ramp."
  }
];

export default timeline;
