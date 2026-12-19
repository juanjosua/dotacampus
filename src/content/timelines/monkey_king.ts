import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Jingu Mastery lane",
    "goal": "Win the lane with Jingu Mastery hits and Boundless Strike, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Hit the enemy four times to charge Jingu Mastery, then use the charges for big hits that heal you.",
    "tips": [
      "Tree Dance lets you jump to trees and away from danger.",
      "Boundless Strike stuns in a line; aim it at a hero and the creeps behind them.",
      "Jingu Mastery gives you strong hits that heal you."
    ],
    "avoid": "Standing on a tree in front of the enemy; if they hit the tree, you fall and get stunned.",
    "ahead": "Gank mid with Tree Dance and Boundless Strike, then come back for your wave.",
    "behind": "Farm the jungle near your lane and wait for Radiance before you fight."
  },
  {
    "title": "Radiance and the farm route",
    "goal": "Radiance (pros: about 17 minutes) to farm faster and hurt every enemy near you.",
    "loop": "Walk through a wave and a camp with Radiance on, then jump between trees to the next one. Join fights that start near your trees.",
    "tips": [
      "Wukong's Command makes a ring of soldiers; enemies inside it take hits from all of them.",
      "Jumping from a tree is the safest way to start a fight; they do not see you coming.",
      "Hide on trees near the river and watch the enemy walk past."
    ],
    "avoid": "Casting Wukong's Command where enemies can just walk out of the ring.",
    "ahead": "Fight for towers with your team; Radiance and Jingu Mastery win long fights.",
    "behind": "Farm the safe side of the map and only fight near your own towers."
  },
  {
    "title": "Black King Bar and the ring",
    "goal": "Aghanim's Scepter and Black King Bar (pros: about 23-27 minutes) to fight in the middle of the enemy.",
    "loop": "Wait on a tree, Boundless Strike the group, jump in, Black King Bar and Wukong's Command around them.",
    "tips": [
      "Stand inside your own ring; it keeps hitting while you hit.",
      "Witch Blade (pros: about 33 minutes) adds damage and slows.",
      "Fight near Roshan where the pit makes enemies stand close together."
    ],
    "avoid": "Jumping in before your team is close. Wukong's Command does not save you alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and cast your ring on the narrow ramp where they must walk."
  },
  {
    "title": "Late game fights",
    "goal": "Eye of Skadi and Daedalus (pros: about 35-36 minutes) to hit hard and slow.",
    "loop": "Walk with your team on the trees, wait for the fight, then ring the enemy where they must stand and hit their carry.",
    "tips": [
      "Trees near the high ground let you jump in from fog.",
      "Parasma (pros: about 40 minutes) adds more damage.",
      "Keep buyback gold; one death late can lose the game."
    ],
    "avoid": "Getting caught in the open with no trees around you to jump to.",
    "ahead": "Push the last buildings while their heroes are dead, with Wukong's Command ready for buybacks.",
    "behind": "Defend your base with Wukong's Command on the ramp and wait for one good fight."
  }
];

export default timeline;
