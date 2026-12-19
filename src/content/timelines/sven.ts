import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Storm Hammer lane",
    "goal": "Last hit well, stun enemy laners who stand close, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Hit creeps, and when the enemy trades, Storm Hammer and hit them with Great Cleave.",
    "tips": [
      "Storm Hammer stuns every enemy near the hero it hits.",
      "Warcry gives armor and speed to you and your team.",
      "Great Cleave hits many creeps at once."
    ],
    "avoid": "Using Storm Hammer only for farm. Keep it ready for heroes who walk up.",
    "ahead": "Push the lane and kill the enemy support with Storm Hammer when they stand close.",
    "behind": "Farm the jungle camps near your lane and wait for Mask of Madness."
  },
  {
    "title": "Mask of Madness and farm",
    "goal": "Mask of Madness (pros: about 10 minutes), then Blink Dagger (about 17) to start fights.",
    "loop": "Cleave a wave, then the nearest camp, then the next wave. Join a fight only when it is close and Storm Hammer is ready.",
    "tips": [
      "Mask of Madness makes you hit very fast but you take more damage while it is on.",
      "God's Strength gives a huge damage boost; save it for fights, not for farm.",
      "Echo Sabre (pros: about 15 minutes) is a common choice before Blink Dagger."
    ],
    "avoid": "Turning on Mask of Madness in a fight you cannot win quickly. You take more damage and cannot cast.",
    "ahead": "Blink onto a support with God's Strength and take the tower after the kill.",
    "behind": "Farm the safe side of the map until Blink Dagger and Black King Bar are both done."
  },
  {
    "title": "Black King Bar and the big blink",
    "goal": "Black King Bar (pros: about 23 minutes) so stuns cannot stop your blink.",
    "loop": "Wait in fog, then God's Strength, Blink, Black King Bar and Storm Hammer the group, and cleave them all.",
    "tips": [
      "Daedalus (pros: about 29 minutes) adds big critical hits to every cleave.",
      "Harpoon (pros: about 28 minutes) pulls you to a hero who runs.",
      "Warcry right before your team runs in; armor and speed help everyone."
    ],
    "avoid": "Blinking in before your team. Even with Black King Bar, five heroes can still hit you.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground; cleave hits everyone who climbs the narrow ramp together."
  },
  {
    "title": "Late cleave",
    "goal": "Buy Satanic (pros: about 37 minutes) to heal back in long fights, and cleave their whole team.",
    "loop": "Walk with your team, Storm Hammer the group when the fight starts, and cleave the heroes who stand together.",
    "tips": [
      "Keep buyback gold; the last fights decide the game.",
      "After a won fight, cleave the creeps and hit the buildings fast.",
      "Sabatons of Mordiggian or Swift Blink are common last items."
    ],
    "avoid": "Getting caught in a fight while God's Strength is on cooldown. Wait for it before you go in.",
    "ahead": "End the game while their heroes are dead, and cleave the creeps on their high ground.",
    "behind": "Defend your base and wait for them to group on the ramp before you blink in."
  }
];

export default timeline;
