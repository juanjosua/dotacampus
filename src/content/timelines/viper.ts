import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Poison Attack mid",
    "goal": "Win the mid lane with Poison Attack and Nethertoxin, and keep the enemy mid away from creeps.",
    "loop": "Poison Attack the enemy mid every time they come to last hit. Nethertoxin breaks passives and hurts heroes in the area.",
    "tips": [
      "Power Treads (pros: about 7 minutes).",
      "Corrosive Skin slows heroes who hit you and resists magic.",
      "Viper Strike at level 6 slows a hero a lot."
    ],
    "avoid": "Using all your mana on harass and having no Viper Strike for a gank.",
    "ahead": "Push the tower and rotate with Viper Strike.",
    "behind": "Farm the wave and stay near your tower."
  },
  {
    "title": "Aghanim's Scepter and tower push",
    "goal": "Aghanim's Scepter (pros: about 20 minutes) for stronger fights and pushes.",
    "loop": "Push lanes and towers with Poison Attack, and Viper Strike the hero who comes to defend.",
    "tips": [
      "Hurricane Pike (pros: about 23 minutes) gives range and escape.",
      "Viper is very strong in mid game; fight now.",
      "Nethertoxin on heroes with strong passives."
    ],
    "avoid": "Farming alone for a late item. Viper is strongest now; every minute you wait helps their carry.",
    "ahead": "Group with your team and take a tower each time Viper Strike is ready.",
    "behind": "Farm the lanes near your towers and fight there, where enemies must walk into your poison."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 31 minutes) so you can stay in the fight.",
    "loop": "Hit from the back, Viper Strike their key hero, and Nethertoxin the group.",
    "tips": [
      "Manta Style (pros: about 25 minutes) helps you survive.",
      "Hit the hero your team attacks.",
      "Push buildings after fights."
    ],
    "avoid": "Walking first into fog. You are tough, but you have no escape if four heroes jump on you.",
    "ahead": "Take Roshan and push high ground; poison makes their heroes slow to defend.",
    "behind": "Defend high ground with Poison Attack on the ramp."
  },
  {
    "title": "Finish before the late game",
    "goal": "Eye of Skadi (pros: about 38 minutes) to slow and survive.",
    "loop": "Fight with your team and Viper Strike their carry.",
    "tips": [
      "Keep buyback gold.",
      "End the game before their carry catches up."
    ],
    "avoid": "Waiting for the late game. Viper is strongest before 35 minutes.",
    "ahead": "End the game now; every minute you wait helps their carry more than you.",
    "behind": "Defend your base and look for one good fight."
  }
];

export default timeline;
