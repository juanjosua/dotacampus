import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Greed lane with Acid Spray",
    "goal": "Farm the lane and the nearest camp at the same time and start your Radiance quickly.",
    "loop": "Acid Spray the wave and the closest camp, last hit both, and Unstable Concoction any enemy who walks at you.",
    "tips": [
      "Corrosive Weaponry slows enemies the more you hit them.",
      "Charge Unstable Concoction before you throw it; a full charge stuns longest.",
      "Chemical Rage at level 6 makes your farm and regen much faster."
    ],
    "avoid": "Throwing Concoction too late. It explodes on you if you hold it too long.",
    "ahead": "Push the wave and farm the enemy jungle near your lane while their carry is busy.",
    "behind": "Farm the jungle with Chemical Rage and stay away from the river."
  },
  {
    "title": "Radiance and Blink Dagger",
    "goal": "Radiance (pros: about 14 minutes) and Blink Dagger (about 17) to farm fast and start fights.",
    "loop": "Radiance burns waves and camps as you walk. Blink onto a support, Concoction them, and let your team follow.",
    "tips": [
      "Radiance lets you farm two camps at once; walk between them.",
      "Blink in with Chemical Rage on so you stay alive.",
      "Your gold lets you buy an Aghanim's Scepter for an ally later."
    ],
    "avoid": "Diving into five heroes with no Black King Bar. Their stuns and slows kill you.",
    "ahead": "Group with your team, take towers, and force fights around them with Blink Dagger.",
    "behind": "Farm hard on the safe side; Alchemist catches up faster than any other hero."
  },
  {
    "title": "Black King Bar and the front line",
    "goal": "Black King Bar (pros: about 24 minutes) and Heart of Tarrasque (about 27).",
    "loop": "Walk in front of your team, Black King Bar when fights start, and hit the closest key target.",
    "tips": [
      "Assault Cuirass (pros: about 30 minutes) adds armor for your team.",
      "Concoction a hero before you blink; the stun lands as you arrive.",
      "Take Roshan with your team; you kill it fast with Radiance."
    ],
    "avoid": "Using Black King Bar too early, before they show their spells. Wait for their first stun.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Farm the safe side and defend the ramp with Radiance burning their heroes."
  },
  {
    "title": "Unstoppable late game",
    "goal": "Abyssal Blade (pros: about 35 minutes) and Aghanim's Scepter to break the last towers.",
    "loop": "Push with your team, start the fight with Blink and Concoction, and stay in the middle of the enemy.",
    "tips": [
      "Abyssal Blade stuns a hero who would escape.",
      "Chemical Rage heals you a lot; drop back for a few seconds and come back.",
      "Keep buyback gold; you have more than anyone."
    ],
    "avoid": "Waiting too long. Their carry will outscale you if the game drags.",
    "ahead": "End the game now while your items are ahead of theirs and their heroes are dead.",
    "behind": "Defend high ground and look for one good fight to turn it."
  }
];

export default timeline;
