import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dispose lane",
    "goal": "Win the lane with Dispose and Rebound, and set up kills for your carry by throwing enemies toward them.",
    "loop": "Walk up to an enemy laner, Dispose them behind you toward your carry, and Rebound in when they try to run.",
    "tips": [
      "Dispose throws an enemy behind you and stuns them where they land.",
      "Rebound jumps to any unit, friend or foe, and slows enemies where you land.",
      "Sidekick gives you and an ally bonus damage and lifesteal.",
      "Phase Boots are the most common first boots in public games."
    ],
    "avoid": "Throwing an enemy into their own tower or team. Check where they land before you Dispose.",
    "ahead": "Rotate to mid at level 6 with Unleash and kill their mid with Dispose and punches.",
    "behind": "Stay near your tower, Dispose the hero who dives your carry, and pull the small camp."
  },
  {
    "title": "Unleash ganks",
    "goal": "Gank with Unleash and Dispose, and buy Black King Bar or Blink Dagger, common items here.",
    "loop": "Smoke into a lane, Rebound onto the target, Dispose them toward your team, and Unleash to finish them.",
    "tips": [
      "Unleash gives you fast punches that hurt and slow everyone near the target.",
      "Rebound onto a creep or ward to get close to the target.",
      "Sidekick on your carry gives them lifesteal in fights.",
      "Ward their jungle before you gank so you know who can help them."
    ],
    "avoid": "Using Unleash on a hero who can turn invisible or become immune. Your punches will miss.",
    "ahead": "Take towers with your team after every won fight, and invade their jungle.",
    "behind": "Defend towers with your team and Dispose the hero who dives under them back into your tower's range."
  },
  {
    "title": "Black King Bar and Blink",
    "goal": "Start fights with Blink and Dispose, and stay in fights with Black King Bar.",
    "loop": "Blink to their weakest hero, Dispose them into your team, Black King Bar, and Unleash the group.",
    "tips": [
      "Black King Bar lets you punch without being stunned.",
      "Dispose their carry into your team when they jump in.",
      "Aghanim's Scepter and Solar Crest are common items here.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Starting a fight before your team is close enough to follow. You will die alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Dispose throws heroes into your team."
  },
  {
    "title": "Late game punches",
    "goal": "Throw their key hero into your team and punch through their supports in every big fight.",
    "loop": "Wait for their jump, Dispose them into your team, Black King Bar, and Unleash their supports.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Abyssal Blade and Nullifier are common late items.",
      "Sidekick on your carry helps them survive.",
      "Dispose a hero out of their team when they push."
    ],
    "avoid": "Using Dispose on a hero who can escape before your team reaches them.",
    "ahead": "End the game while their heroes are dead, with Unleash on their buildings.",
    "behind": "Defend your base and Dispose the first hero who comes up the ramp."
  }
];

export default timeline;
