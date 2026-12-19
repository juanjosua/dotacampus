import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Geminate Attack lane",
    "goal": "Last hit and harass with Geminate Attack.",
    "loop": "Hit enemies when they come to last hit; Geminate Attack hits twice. Shukuchi makes you invisible and fast to escape or gank.",
    "tips": [
      "Falcon Blade and Power Treads (pros: about 6-7 minutes).",
      "The Swarm lowers armor and gives vision.",
      "Time Lapse returns you to where you were a few seconds ago."
    ],
    "avoid": "Using Shukuchi to chase when you need it to escape.",
    "ahead": "Push the lane and kill the enemy support.",
    "behind": "Farm the jungle and wait for Desolator."
  },
  {
    "title": "Desolator and ganks",
    "goal": "Desolator (pros: about 17 minutes) to kill supports fast.",
    "loop": "Farm, Shukuchi to a support, hit them with Geminate Attack, and Time Lapse if you get caught.",
    "tips": [
      "Mjollnir (pros: about 18 minutes) makes you farm fast.",
      "Push towers with Desolator after kills.",
      "The Swarm on many heroes before a fight."
    ],
    "avoid": "Fighting without Time Lapse ready.",
    "ahead": "Keep killing supports and take towers.",
    "behind": "Farm safely and pick off lone heroes."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Dragon Lance and Black King Bar (pros: about 20-28 minutes).",
    "loop": "Shukuchi in when the fight starts, hit the closest key target, and Time Lapse out when you are low.",
    "tips": [
      "Manta Style removes slows.",
      "Stay at the back and hit from range.",
      "Time Lapse heals you and removes debuffs."
    ],
    "avoid": "Being first in fights. Let the enemy use stuns on your front line, then Shukuchi in.",
    "ahead": "Take Roshan and push high ground; you hit towers fast with Desolator.",
    "behind": "Defend high ground and pick off heroes who climb it first."
  },
  {
    "title": "Late game damage",
    "goal": "Eye of Skadi or Satanic (pros: about 36-42 minutes).",
    "loop": "Fight with your team, hit the closest key target, and Time Lapse when you are low.",
    "tips": [
      "Keep buyback gold.",
      "Push buildings after fights."
    ],
    "avoid": "Getting caught while Time Lapse is on cooldown. It is what keeps you alive in every fight.",
    "ahead": "Push the last buildings while their heroes are dead; Geminate Attack takes towers fast.",
    "behind": "Defend high ground, Shukuchi onto heroes who walk up first, and Time Lapse back out."
  }
];

export default timeline;
