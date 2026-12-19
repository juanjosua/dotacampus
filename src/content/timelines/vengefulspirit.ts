import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Missile in lane",
    "goal": "Last hit, stun with Magic Missile, and win trades.",
    "loop": "Hit creeps and the enemy laner. Magic Missile them when they walk close.",
    "tips": [
      "Power Treads and Falcon Blade are common first items.",
      "Vengeance Aura helps your allies.",
      "Wave of Terror lowers armor."
    ],
    "avoid": "Using Magic Missile on a hero your team cannot follow.",
    "ahead": "Push the tower and kill the offlaner with your support.",
    "behind": "Farm the jungle near your tower and wait for items."
  },
  {
    "title": "Swap and fight",
    "goal": "Nether Swap at level 6 and Aghanim's Scepter, a common item.",
    "loop": "Join fights, swap the enemy who stands forward into your team, and hit.",
    "tips": [
      "Swap an ally out of danger.",
      "Aghanim's Scepter leaves an image when you die.",
      "Missile then swap."
    ],
    "avoid": "Swapping into the enemy team when your team is far away.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers and swap allies out of their dive."
  },
  {
    "title": "Manta and fights",
    "goal": "Manta Style and Solar Crest are common items.",
    "loop": "Fight with your team, swap their key hero, and hit.",
    "tips": [
      "Force Staff is common.",
      "Stand behind your team.",
      "Take Roshan with your team."
    ],
    "avoid": "Walking in first before your team. You are the easiest hero for them to stun.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and swap heroes off the ramp."
  },
  {
    "title": "Late game swaps",
    "goal": "Butterfly and Black King Bar are common late items.",
    "loop": "Swap their key hero into your team in every fight.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Swap allies out of danger."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and swap heroes off the ramp."
  }
];

export default timeline;
