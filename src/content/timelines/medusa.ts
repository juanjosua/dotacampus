import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Safe farm",
    "goal": "Farm the safe lane with Split Shot and Mana Shield, and buy Power Treads, the common first boots here.",
    "loop": "Last hit, use Split Shot to hit many creeps, turn Mana Shield on when they hit you, and stay near your support.",
    "tips": [
      "Split Shot hits several targets at once with weaker arrows.",
      "Mana Shield uses your mana to block damage.",
      "Mystic Snake jumps between enemies and steals mana from each one it hits.",
      "Falcon Blade is a common early item for mana and damage."
    ],
    "avoid": "Fighting early with low mana. Mana Shield is weak when your mana pool is empty.",
    "ahead": "Push your wave and farm the nearby camps with Split Shot, so you get Manta Style sooner.",
    "behind": "Farm the wave under your tower and the safe camps, and wait for Manta Style before you fight."
  },
  {
    "title": "Manta Style farm",
    "goal": "Finish Manta Style, a common item for this hero, and farm the whole map with Split Shot.",
    "loop": "Farm lanes and camps with Split Shot and illusions, and join fights only when your team is close.",
    "tips": [
      "Manta Style adds illusions that farm and fight for you.",
      "Split Shot clears camps and waves fast.",
      "Mana Shield blocks a lot of damage when your mana is full.",
      "Ward the jungle so you see their movement."
    ],
    "avoid": "Farming far from your team without vision. Medusa is slow and easy to catch.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle while they defend.",
    "behind": "Farm safe camps near your towers and let your team defend until your items are done."
  },
  {
    "title": "Big items",
    "goal": "Buy Butterfly, Eye of Skadi and Mjollnir, common items here, and turn on Stone Gaze in fights.",
    "loop": "Stand behind your team, hit everyone with Split Shot, and use Stone Gaze when their heroes face you.",
    "tips": [
      "Stone Gaze slows heroes who look at you and turns them to stone if they keep looking.",
      "Eye of Skadi slows every hero your split arrows hit.",
      "Ward around Roshan before your team goes there.",
      "Mana Shield keeps you alive while you hit."
    ],
    "avoid": "Standing in front of your team. Let their stuns land on someone else first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Split Shot and Stone Gaze stop their push."
  },
  {
    "title": "Late game carry",
    "goal": "Win the big fights late with Split Shot and Stone Gaze, and buy Daedalus or Disperser, common late items.",
    "loop": "Stay behind your team, hit every hero with Split Shot, and use Stone Gaze when they dive you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Medusa grows stronger the longer the game goes.",
      "Stone Gaze stops heroes who jump on you.",
      "Push lanes with Split Shot before every fight."
    ],
    "avoid": "Being caught alone with low mana. Mana Shield is your life in the late game.",
    "ahead": "End the game while their heroes are dead, with Split Shot on their buildings and creeps.",
    "behind": "Defend your base with Split Shot on the ramp and Stone Gaze when they walk up."
  }
];

export default timeline;
