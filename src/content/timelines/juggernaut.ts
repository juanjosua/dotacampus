import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Win the safe lane",
    "goal": "Last hit well and kill the enemy offlaner if they play too close. Juggernaut wins most early trades.",
    "loop": "Hit creeps, and use Blade Fury when an enemy hero is next to you: it spins, hurts everyone near you and blocks magic. Blade Dance gives critical hits that help you take kills.",
    "tips": [
      "Blade Fury is also your escape; keep its mana for when a gank comes.",
      "Healing Ward heals your support too; drop it after a trade.",
      "Pros finish Power Treads at about 6 minutes."
    ],
    "avoid": "Using Blade Fury just to farm creeps early. Then you have no escape when they gank.",
    "ahead": "Push the lane, take the enemy offlane tower early, and farm their jungle.",
    "behind": "Farm the jungle camps behind your tower until your Battle Fury is done."
  },
  {
    "title": "Battle Fury and farm",
    "goal": "Finish Battle Fury (pros: about 14 minutes), then farm lanes and camps quickly.",
    "loop": "Clear a wave, walk to the nearest camp, then the next wave. Blade Fury clears camps very fast with Battle Fury.",
    "tips": [
      "Join fights only when your team is close and Omnislash is ready.",
      "Omnislash an isolated hero so every slash hits them.",
      "Yasha often follows Battle Fury for more speed."
    ],
    "avoid": "Using Omnislash on a group; the slashes spread and kill no one.",
    "ahead": "Farm the enemy jungle with your team nearby, and take towers after won fights.",
    "behind": "Farm your own jungle safely and finish Manta Style before you fight."
  },
  {
    "title": "Manta Style and fight",
    "goal": "Finish Manta Style (pros: about 21 minutes) and look for fights around towers and Roshan.",
    "loop": "Push a lane with your team, take the tower, and Omnislash the first hero who walks in alone to defend it.",
    "tips": [
      "Manta Style removes many slows and silences: use it the moment you are caught.",
      "Blink Dagger (pros: about 26 minutes) lets you start Omnislash on the hero you choose.",
      "Drop Healing Ward under the tower you push so your team can stay longer."
    ],
    "avoid": "Fighting while Blade Fury is on cooldown. It is your shield against magic and stuns.",
    "ahead": "Take Roshan with your team and use the Aegis to push high ground.",
    "behind": "Farm your jungle and wait for Blink Dagger before you start fights."
  },
  {
    "title": "Close the game",
    "goal": "Butterfly or Eye of Skadi so you live longer in fights and hit harder.",
    "loop": "Group with your team, find an enemy alone, Omnislash them, then push the closest tower with Healing Ward.",
    "tips": [
      "Keep gold for buyback: one late death can lose the game.",
      "Aghanim's Scepter makes Omnislash longer and lets you use it more often.",
      "Monkey King Bar if the enemy has evasion, like Phantom Assassin's Blur."
    ],
    "avoid": "Going up high ground alone. Wait for your team and a creep wave first.",
    "ahead": "End the game with the Aegis before the enemy carry is ready.",
    "behind": "Defend your base, catch the hero who walks in first, and push back after a won fight."
  }
];

export default timeline;
