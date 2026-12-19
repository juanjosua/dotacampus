import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Safe farm",
    "goal": "Last hit every creep and stay alive. Spectre is weak now and strong later.",
    "loop": "Hit creeps, Spectral Dagger to escape ganks, and stay close to your tower.",
    "tips": [
      "Hand of Midas is common to grow faster.",
      "Spectral Dagger lets you walk through trees and cliffs.",
      "Dispersion sends back part of the damage you take."
    ],
    "avoid": "Fighting early. You lose fights now, so farm and wait for items.",
    "ahead": "Farm the lane and push the wave into their tower when it is safe.",
    "behind": "Farm the jungle near your tower and stay away from their heroes."
  },
  {
    "title": "Radiance and Haunt",
    "goal": "Radiance is a common item to farm fast and burn enemies near you.",
    "loop": "Farm lanes and camps with Radiance, and Haunt into fights only when your team needs you.",
    "tips": [
      "Haunt reaches every enemy hero.",
      "Desolate hurts heroes who are alone.",
      "Manta Style is a common next item."
    ],
    "avoid": "Haunting into fights your team is already losing. You arrive and die too.",
    "ahead": "Take towers with your team while you keep farming between fights.",
    "behind": "Farm safely and let your team buy time until you have items."
  },
  {
    "title": "Haunt fights",
    "goal": "Manta Style and Blade Mail are common items for fights.",
    "loop": "Farm, then Haunt into every fight your team starts and step to the best target.",
    "tips": [
      "Blade Mail sends back damage.",
      "Step to their carry or a lone support.",
      "Take Roshan with your team."
    ],
    "avoid": "Haunting before your team starts. Wait until their spells are used.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and Haunt the heroes who climb the ramp."
  },
  {
    "title": "Late game carry",
    "goal": "Spectre is strongest now; fight with your team every time.",
    "loop": "Haunt into fights, kill their key heroes, and push buildings after.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after every won fight.",
      "Avoid Ice Blast."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Haunt the heroes who climb the ramp."
  }
];

export default timeline;
