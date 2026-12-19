import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Quiet lane, every last hit",
    "goal": "Last hit as many creeps as you can and survive until Battle Fury.",
    "loop": "Hit creeps with Quelling Blade and Mana Break. Blink away the moment an enemy commits; you are not here to trade.",
    "tips": [
      "Pros finish Power Treads at about 7 minutes.",
      "Counterspell blocks a targeted spell; save it for the stun that would kill you.",
      "Farm the camps near your lane when the wave is pushed too far."
    ],
    "avoid": "Fighting for kills in lane. A dead Anti-Mage loses the game slowly.",
    "ahead": "Push your lane a bit and farm the enemy small camp to deny them gold.",
    "behind": "Leave the lane for your jungle and stack farm there until Battle Fury."
  },
  {
    "title": "Battle Fury and the farm route",
    "goal": "Battle Fury (pros: about 14 minutes), then clear lanes and camps without stopping.",
    "loop": "Cleave a wave, blink to the next camp, cleave two camps, then the next wave. Always farm the lane furthest from the enemy team.",
    "tips": [
      "Blink between camps: it saves seconds every trip.",
      "Look at the minimap every few seconds; when four enemies are missing, leave.",
      "Keep a teleport scroll to escape or to save a tower."
    ],
    "avoid": "Joining fights before Manta Style. You die in two stuns and lose your farm.",
    "ahead": "Farm the enemy jungle near your lanes and force them to answer you.",
    "behind": "Farm only behind your own towers and split push the far lane."
  },
  {
    "title": "Manta Style and split pushing",
    "goal": "Manta Style (pros: about 21 minutes) to push lanes and survive the first stun.",
    "loop": "Push a lane with illusions while your team stands away from the enemy. Teleport into a fight only after the enemy uses their big spells.",
    "tips": [
      "Manta Style removes many slows and silences; use it as soon as you are caught.",
      "Mana Void hits hardest on a hero with no mana left; burn their mana first.",
      "Eye of Skadi (pros: about 29 minutes) makes you hard to run from."
    ],
    "avoid": "Starting fights yourself. Arrive late, when their stuns and spells are already used.",
    "ahead": "Take towers on the far side of the map while your team holds the middle.",
    "behind": "Keep farming the lanes safely, split push, and let the enemy come to you."
  },
  {
    "title": "The late-game monster",
    "goal": "Butterfly and Black King Bar (pros: about 31-35 minutes) and fight with your team.",
    "loop": "Push with your team, wait for the enemy to show their spells, then blink onto their supports and mana-burn their cores.",
    "tips": [
      "Abyssal Blade can stun a hero even through spell immunity.",
      "Keep gold for buyback in every fight now.",
      "Blink out of the fight if three heroes turn on you; come back when spells are used."
    ],
    "avoid": "Farming the jungle while your team fights five against four. Join the big fights.",
    "ahead": "End the game with your team before their carry catches up with items.",
    "behind": "Split push one lane after another; they cannot defend two places at once."
  }
];

export default timeline;
