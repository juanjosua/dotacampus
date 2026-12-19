import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Battery Assault lane",
    "goal": "Win short trades with Battery Assault and trap heroes with Power Cogs.",
    "loop": "Walk next to an enemy, Battery Assault, then Power Cogs around them so they cannot escape.",
    "tips": [
      "Tranquil Boots (pros: about 13 minutes).",
      "Rocket Flare gives vision and hurts heroes anywhere on the map.",
      "Hookshot at level 6 pulls you to a hero and stuns them."
    ],
    "avoid": "Placing Power Cogs where they push the enemy away from you.",
    "ahead": "Walk to mid with Hookshot and Cogs and catch the enemy mid.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Hookshot ganks",
    "goal": "Hookshot heroes from far and trap them in Cogs while your team arrives.",
    "loop": "Find a hero who stands alone, Hookshot them, Power Cogs around both of you, and Battery Assault while your team comes.",
    "tips": [
      "Hookshot stops at the first unit it hits; aim past creeps.",
      "Rocket Flare a dark area to see who is there before you go in.",
      "Ward the enemy jungle so you can find lone heroes."
    ],
    "avoid": "Hookshotting into four heroes alone. You are tough, but not that tough.",
    "ahead": "Keep ganking side lanes and take the tower after each kill.",
    "behind": "Defend towers and trap the hero who dives deepest in Cogs."
  },
  {
    "title": "Fights and Cogs",
    "goal": "Solar Crest and Blink Dagger (pros: about 27-29 minutes) to start fights.",
    "loop": "Hookshot or blink onto their key hero, Power Cogs to trap them away from their team, and Battery Assault.",
    "tips": [
      "Cogs trap a hero inside the Roshan pit.",
      "Rocket Flare a hero who runs low.",
      "Ward around Roshan before your team starts it."
    ],
    "avoid": "Walking into fog alone to ward. Use Rocket Flare to see first.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and trap the hero who climbs first in Cogs."
  },
  {
    "title": "Late game support",
    "goal": "Force Staff (pros: about 39 minutes) to save allies.",
    "loop": "Walk with your team, Hookshot their carry or support when the fight starts, and trap them in Cogs.",
    "tips": [
      "Keep buyback gold.",
      "Cogs can block a hero from their own team.",
      "Eul's Scepter (pros: about 38 minutes) helps you escape."
    ],
    "avoid": "Starting a fight with Hookshot when your team is too far to follow.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Hookshot the hero who walks up first."
  }
];

export default timeline;
