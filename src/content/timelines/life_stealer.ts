import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Feast in the safe lane",
    "goal": "Last hit well and win short trades with Feast, which heals you on every hit.",
    "loop": "Hit creeps. When the enemy laner walks up, Open Wounds and hit them; Feast heals you while it hurts them.",
    "tips": [
      "Phase Boots (pros: about 6 minutes) help you reach heroes who try to kite you.",
      "Rage makes you immune to debuffs; save it for their stun.",
      "Infest a creep to hide and heal when you are low."
    ],
    "avoid": "Chasing ranged heroes who kite you. You are melee and lose the trade if you never reach them.",
    "ahead": "Kill the enemy offlaner with Open Wounds and push the tower with your wave.",
    "behind": "Farm the jungle near your tower and wait for Radiance before you fight."
  },
  {
    "title": "Radiance and farm",
    "goal": "Radiance (pros: about 17 minutes) and Armlet of Mordiggian (about 20) to farm and fight.",
    "loop": "Farm lanes and camps with Radiance on, then join fights where you can reach their heroes quickly.",
    "tips": [
      "Radiance burns every enemy near you, so you farm two camps at once.",
      "Open Wounds lets your whole team heal when they hit the target.",
      "Infest an ally who walks into the fight to arrive with them."
    ],
    "avoid": "Fighting heroes who stop your healing, such as Ancient Apparition, without a plan.",
    "ahead": "Take towers with your team while Radiance burns the heroes who defend.",
    "behind": "Farm safely and fight near your own towers, where they must come to you."
  },
  {
    "title": "Sange and Yasha fights",
    "goal": "Sange and Yasha (pros: about 26 minutes) for more health and speed in fights.",
    "loop": "Infest an ally, burst out in the middle of the fight, Rage, and hit their tank or carry.",
    "tips": [
      "Feast is strongest against heroes with big health.",
      "Rage right before their stun lands on you.",
      "Take Roshan fast; Feast hurts it a lot."
    ],
    "avoid": "Using Rage too early, before their stuns are cast. You have nothing left when they come.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and Feast the tank who climbs the ramp first."
  },
  {
    "title": "Late game tank killer",
    "goal": "Buy items for damage and survival, such as Abyssal Blade or Satanic, and win the long fights.",
    "loop": "Fight with your team, hit their biggest hero, and Rage when they try to stun you.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Infest an ally to escape a lost fight.",
      "Push buildings right after every won fight."
    ],
    "avoid": "Getting kited alone by ranged heroes. Walk with your team so they cannot run from you.",
    "ahead": "End the game while their heroes are dead, and hit their buildings fast.",
    "behind": "Defend your base and Feast their tank when they push the ramp."
  }
];

export default timeline;
