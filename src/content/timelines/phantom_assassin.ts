import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stifling Dagger lane",
    "goal": "Last hit with Stifling Dagger and right clicks, and punish laners who come close.",
    "loop": "Dagger the creep you would miss or a hero who walks up. Phantom Strike onto a low hero and hit them with your critical hits.",
    "tips": [
      "Power Treads (pros: about 7 minutes).",
      "Phantom Strike can also jump to your own creeps to escape.",
      "Immaterial makes physical attacks miss you; you win hit trades."
    ],
    "avoid": "Jumping onto a hero when their support has a stun ready.",
    "ahead": "Push the lane and kill the enemy support with Dagger and Phantom Strike.",
    "behind": "Farm the jungle near your tower and wait for Battle Fury."
  },
  {
    "title": "Battle Fury and fast farm",
    "goal": "Battle Fury (pros: about 15 minutes), then farm lanes and camps quickly.",
    "loop": "Clear waves and camps with cleave, and jump onto heroes who show alone near you.",
    "tips": [
      "Coup de Grace critical hits come at random; long fights give you more of them.",
      "Desolator (pros: about 22 minutes) makes you kill heroes and towers faster.",
      "Dagger a hero who runs to slow them."
    ],
    "avoid": "Fighting five heroes alone. You are strong, but stuns still kill you.",
    "ahead": "Fight for towers with your team.",
    "behind": "Farm safely and join only fights near your towers."
  },
  {
    "title": "Black King Bar and the backline",
    "goal": "Black King Bar (pros: about 25 minutes) so you can jump on their supports and cores.",
    "loop": "Wait for the fight, Phantom Strike onto the weakest key hero, Black King Bar and kill them.",
    "tips": [
      "Skull Basher and Abyssal Blade (pros: about 31-32 minutes) stun a hero who would escape.",
      "Phantom Strike gives fast attacks for a short time.",
      "Enemies buy Monkey King Bar to hit through Immaterial; watch their items."
    ],
    "avoid": "Using Black King Bar too early, before their big spells are cast.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and jump onto heroes who walk up first."
  },
  {
    "title": "Kill fast late",
    "goal": "Satanic (pros: about 35 minutes) to heal back in long fights.",
    "loop": "Fight with your team, jump on their carry or best spell caster, and kill them before they act.",
    "tips": [
      "Divine Rapier is a big risk; buy it only when you are sure you will not die.",
      "Keep buyback gold.",
      "Hit buildings fast after a won fight."
    ],
    "avoid": "Walking first into fog. One stun chain and you lose the fight.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and wait for a hero who walks forward alone."
  }
];

export default timeline;
