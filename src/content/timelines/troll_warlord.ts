import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Ranged form lane",
    "goal": "Last hit in ranged form and switch to melee form to win trades.",
    "loop": "Last hit in ranged form. When an enemy comes close, switch to melee and hit them until Fervor stacks.",
    "tips": [
      "Phase Boots is a common early item (pros: about 6 minutes).",
      "Whirling Axes slows in ranged form and blinds in melee form.",
      "Fervor gives attack speed with every hit on one target."
    ],
    "avoid": "Staying in melee form under the enemy tower. The tower hits you while you chase.",
    "ahead": "Push the tower with your wave and kill the offlaner when they walk up.",
    "behind": "Farm the jungle near your tower and wait for Battle Fury before you fight."
  },
  {
    "title": "Battle Fury farm",
    "goal": "Battle Fury (pros: about 14 minutes) to farm lanes and camps fast.",
    "loop": "Farm lanes and camps in melee form, and join only the fights that happen near you.",
    "tips": [
      "Battle Fury cleaves the whole camp at once.",
      "Fervor makes Roshan easy; take it early.",
      "Manta Style (pros: about 21 minutes) is a common next item."
    ],
    "avoid": "Fighting before Battle Fury. You are weak until you can farm fast.",
    "ahead": "Take Roshan early while their heroes are far away, then push a tower.",
    "behind": "Farm safely in your own jungle and avoid fights until you have items."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Sange and Yasha (pros: about 22 minutes) and Black King Bar (about 26).",
    "loop": "Walk in with Black King Bar, hit one hero until Fervor stacks, and Battle Trance when you are low.",
    "tips": [
      "Battle Trance stops you from dying for a few seconds.",
      "Use melee form for most fights; it hits harder.",
      "Manta Style removes many debuffs from you."
    ],
    "avoid": "Switching targets often. Fervor builds attack speed only while you hit one target.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and kill the heroes who climb the ramp first."
  },
  {
    "title": "Late game carry",
    "goal": "Items like Monkey King Bar and Aghanim's Scepter (pros: about 31-37 minutes).",
    "loop": "Fight with your team and kill one hero at a time with Fervor stacked.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings fast in melee form after won fights.",
      "Battle Trance only when you are low."
    ],
    "avoid": "Using Battle Trance too early, before you are low. It ends before the fight does.",
    "ahead": "End the game while their heroes are dead, and hit their buildings in melee form.",
    "behind": "Defend your base and hit the heroes who climb the ramp first."
  }
];

export default timeline;
