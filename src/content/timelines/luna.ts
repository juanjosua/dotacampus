import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Safe lane with Moon Glaives",
    "goal": "Last hit every creep and stay safe; Luna is weak until her first items.",
    "loop": "Hit creeps, and use Lucent Beam to stop a hero who trades with you or to take a creep you would miss.",
    "tips": [
      "Moon Glaives bounce between creeps and heroes; harass when they stand near the wave.",
      "Pros finish Power Treads at about 6 minutes.",
      "Mask of Madness (pros: about 10 minutes) speeds up your farm."
    ],
    "avoid": "Chasing heroes in lane. You lose farm and they can turn on you.",
    "ahead": "Push the lane and farm the enemy jungle near your lane with Moon Glaives.",
    "behind": "Farm the jungle near your tower and wait for Mask of Madness."
  },
  {
    "title": "Farm fast with Manta Style",
    "goal": "Manta Style (pros: about 17 minutes) and farm lanes and camps quickly.",
    "loop": "Clear a wave with glaives, walk to the nearest camp, then the next wave. Join only fights next to you.",
    "tips": [
      "Your glaives clear camps very fast; farm two camps at once where they are close.",
      "Eclipse hurts enemies near you; use it in fights where they cannot run.",
      "Hurricane Pike pushes heroes who jump on you away."
    ],
    "avoid": "Walking into fog alone. Luna has no escape spell until Manta Style.",
    "ahead": "Take towers with your team after every won fight, and push the next lane.",
    "behind": "Farm safely with Moon Glaives near your towers and wait for Black King Bar."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 24 minutes) and fight with your team.",
    "loop": "Push a lane, take a tower, and hit the enemy team with glaives while Black King Bar is on.",
    "tips": [
      "Blink Dagger (pros: about 24 minutes) lets you jump into a group and use Eclipse where they cannot run.",
      "Stand at the back of the fight and hit the closest hero; glaives spread the damage for you.",
      "Hit the hero standing in the middle of the group so every glaive bounce lands on a hero."
    ],
    "avoid": "Starting a fight without Black King Bar ready. Two stuns and you die before your glaives matter.",
    "ahead": "Take Roshan with your team; with the Aegis you can push high ground.",
    "behind": "Farm the safe side of the map and fight only under your own towers until your next item."
  },
  {
    "title": "End the game",
    "goal": "Eye of Skadi or Butterfly (pros: about 30-33 minutes) to hit harder and live longer.",
    "loop": "Group with your team, push a lane, and fight next to your creeps.",
    "tips": [
      "Daedalus adds big critical hits for shorter fights.",
      "Satanic lets you heal back in the middle of a fight.",
      "Keep gold for buyback: late in the game one death can lose it."
    ],
    "avoid": "Walking up high ground alone. Wait for creeps and your team, then push together.",
    "ahead": "Push with the Aegis and end the game before their late items are done.",
    "behind": "Defend your base, hit them as they climb the ramp, and push back after a won fight."
  }
];

export default timeline;
