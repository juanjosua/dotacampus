import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Safe farm",
    "goal": "Last hit every creep and stay alive. Medusa is weak now and strong later.",
    "loop": "Hit creeps, use Mystic Snake to farm and harass, and keep Mana Shield on.",
    "tips": [
      "Power Treads and Falcon Blade are common first items.",
      "Mana Shield uses mana to absorb damage.",
      "Split Shot farms waves fast."
    ],
    "avoid": "Fighting early. You lose fights now, so farm and wait.",
    "ahead": "Farm the lane and push the wave into their tower when it is safe.",
    "behind": "Farm the jungle safely and stay close to your towers."
  },
  {
    "title": "Manta Style farm",
    "goal": "Manta Style for stats, mana and images that also have Split Shot.",
    "loop": "Farm lanes and camps with Split Shot, and join fights only near your towers.",
    "tips": [
      "Gorgon's Grasp holds enemies in a line.",
      "Cold Blooded turns enemies to stone when they target you with spells.",
      "Keep mana high for Mana Shield."
    ],
    "avoid": "Fighting heroes who burn your mana. Without mana, you have no Mana Shield.",
    "ahead": "Push towers with your team while you keep farming between fights.",
    "behind": "Farm safely and let your team buy time."
  },
  {
    "title": "Big items",
    "goal": "Butterfly and Eye of Skadi are common next items.",
    "loop": "Fight from the back with Split Shot and Stone Gaze when they jump on you.",
    "tips": [
      "Stand behind your team.",
      "Stone Gaze when they commit to hitting you.",
      "Take Roshan with your team."
    ],
    "avoid": "Walking in first. Their stuns land on you before your team arrives.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground; Split Shot hits everyone on the ramp."
  },
  {
    "title": "Late game carry",
    "goal": "Medusa is strongest now; fight with your team.",
    "loop": "Hit from the back, Split Shot the group, and Stone Gaze dives.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Avoid heroes who burn mana."
    ],
    "avoid": "Getting caught alone in a side lane. Walk with your team.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Stone Gaze the heroes who climb the ramp."
  }
];

export default timeline;
