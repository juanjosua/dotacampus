import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stun and farm the lane",
    "goal": "Last hit well and use Wraithfire Blast to stop an enemy who trades with you.",
    "loop": "Hit creeps and stun a hero who comes close, then hit them while they are slowed.",
    "tips": [
      "Mortal Strike gives critical hits; long trades favour you.",
      "Vampiric Spirit makes skeletons when creeps die near you; they push and fight.",
      "Keep mana for Reincarnation once you have it at level 6."
    ],
    "avoid": "Using your mana on stuns and having none left for Reincarnation.",
    "ahead": "Push the lane and take the tower with your skeletons.",
    "behind": "Farm the jungle near your tower and wait for your first item."
  },
  {
    "title": "Farm and join fights",
    "goal": "Your first big item to farm fast and fight with your team.",
    "loop": "Farm lanes and camps, then walk to fights with Reincarnation ready.",
    "tips": [
      "Reincarnation brings you back to life; play to make them use spells on you.",
      "Stun the enemy carry or the hero who would run.",
      "Skeletons push lanes for you while you farm."
    ],
    "avoid": "Fighting when Reincarnation is on cooldown.",
    "ahead": "Fight at towers with your team.",
    "behind": "Farm safely and wait for your next item."
  },
  {
    "title": "Front line in fights",
    "goal": "Stay in the fight longer than anyone and make the enemy kill you twice.",
    "loop": "Walk in first, stun a key hero, hit them with critical hits, and come back with Reincarnation.",
    "tips": [
      "Blink Dagger lets you start fights on the backline.",
      "Black King Bar keeps you hitting through stuns.",
      "Your skeletons help take Roshan fast."
    ],
    "avoid": "Walking into a fight without mana for Reincarnation.",
    "ahead": "Take Roshan and push with two lives.",
    "behind": "Defend high ground; they must kill you twice."
  },
  {
    "title": "Late game with two lives",
    "goal": "Keep mana for Reincarnation and push buildings with your team.",
    "loop": "Fight first, let them use their spells on you, and come back to win the fight.",
    "tips": [
      "Keep buyback gold too; Reincarnation is not enough late.",
      "Hit buildings after fights; your skeletons help."
    ],
    "avoid": "Getting caught alone when Reincarnation is on cooldown.",
    "ahead": "End the game with Aegis and Reincarnation together.",
    "behind": "Defend high ground and turn the fight with two lives."
  }
];

export default timeline;
