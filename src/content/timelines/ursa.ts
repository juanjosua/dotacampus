import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Overpower in lane",
    "goal": "Last hit with Overpower and win trades with Fury Swipes.",
    "loop": "Use Overpower on creeps, and hit the enemy laner when they come close.",
    "tips": [
      "Phase Boots (pros: about 6 minutes).",
      "Fury Swipes adds damage with each hit on the same target.",
      "Earthshock slows enemies near you."
    ],
    "avoid": "Chasing ranged heroes who kite you. You are melee and lose the trade.",
    "ahead": "Kill the offlaner and push the tower with your wave.",
    "behind": "Farm the jungle near your tower and wait for Battle Fury."
  },
  {
    "title": "Battle Fury and Roshan",
    "goal": "Battle Fury (pros: about 14 minutes) and Blink Dagger (about 18).",
    "loop": "Farm fast with Battle Fury and take Roshan early while the enemy is elsewhere.",
    "tips": [
      "Fury Swipes kills Roshan fast.",
      "Blink in on lone heroes.",
      "Enrage cuts the damage you take."
    ],
    "avoid": "Fighting heroes who slow you. You cannot reach them to hit.",
    "ahead": "Take Roshan and push towers with the Aegis.",
    "behind": "Farm safely in your jungle and wait for Blink Dagger."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar (pros: about 27 minutes) and Abyssal Blade (about 31).",
    "loop": "Blink in, Black King Bar, Overpower, and kill one hero.",
    "tips": [
      "Abyssal Blade stuns the target.",
      "Enrage when they focus you.",
      "Aghanim's Scepter (about 27 minutes) is common."
    ],
    "avoid": "Blinking in before their stuns are used. Wait for one of them to be cast.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and kill heroes who climb."
  },
  {
    "title": "End before late",
    "goal": "End the game before their carries outgrow you.",
    "loop": "Fight with your team and kill one hero at a time.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Monkey King Bar is a common late item."
    ],
    "avoid": "Getting kited by heroes you cannot reach. Fight near your team.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and kill the heroes who climb the ramp."
  }
];

export default timeline;
