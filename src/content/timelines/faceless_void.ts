import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Farm with Time Walk as your escape",
    "goal": "Farm the safe lane, win short trades, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, hit the enemy laner when they walk up, and Time Walk away from ganks or to undo the damage you took.",
    "tips": [
      "Time Walk moves you a short way and gives back the health you lost in the last few seconds.",
      "Time Lock sometimes freezes the target and hits them again.",
      "Time Dilation freezes enemy cooldowns and slows them.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Using Time Walk to chase in lane. It is your escape and your heal.",
    "ahead": "Push your wave and farm the nearby camps, then start Battle Fury.",
    "behind": "Farm the wave under your tower and keep Time Walk ready to escape every gank."
  },
  {
    "title": "Battle Fury and fast farm",
    "goal": "Finish Battle Fury (pros: about 15 minutes) and farm the map fast.",
    "loop": "Farm lanes and camps with Battle Fury, join fights near you, and Chronosphere only when you can win the fight.",
    "tips": [
      "Battle Fury lets you clear camps and waves in a few hits.",
      "Chronosphere freezes everyone inside except you for a few seconds.",
      "Ward the jungle so you see their movement.",
      "Time Walk out of a fight that turns bad."
    ],
    "avoid": "Using Chronosphere on one support. Keep it for their carry or a group.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle while they defend.",
    "behind": "Farm safe camps near your towers and wait for Manta Style before you fight."
  },
  {
    "title": "Chronosphere fights",
    "goal": "Buy Manta Style (pros: about 22 minutes) and Black King Bar (pros: about 28 minutes), and win fights with Chronosphere.",
    "loop": "Wait for their team to group, Time Walk in, Chronosphere their group, and hit their carry while they are frozen.",
    "tips": [
      "Your team inside Chronosphere is frozen too, so place it carefully.",
      "Black King Bar stops their stuns before and after Chronosphere.",
      "Ward around Roshan before your team goes there.",
      "Time Dilation stops their saves from coming back."
    ],
    "avoid": "Catching your own team in Chronosphere. Place it where only their heroes are.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Chronosphere the group that walks up."
  },
  {
    "title": "End the game with one Chronosphere",
    "goal": "End the game with a big Chronosphere, and buy Aghanim's Scepter (pros: about 30 minutes) or Butterfly.",
    "loop": "Stay near your team, wait for their saves to be used, then Chronosphere their group and kill their carry.",
    "tips": [
      "Keep buyback gold in the late game.",
      "A good Chronosphere on three heroes can end the game.",
      "Butterfly is a common late item that keeps you alive while you hit.",
      "Kill their supports in Chronosphere if their carry has Black King Bar."
    ],
    "avoid": "Casting Chronosphere when their Black King Bars are up. Bait them out first.",
    "ahead": "End the game while their heroes are dead, with Chronosphere ready for their buybacks.",
    "behind": "Defend your base and Chronosphere the group that walks up the ramp."
  }
];

export default timeline;
