import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Win the lane with Cask and Maledict",
    "goal": "Keep your carry safe and alive, and make the enemy laners go back to base.",
    "loop": "Paralyzing Cask bounces between heroes and creeps, so throw it when an enemy hero stands near creeps. Maledict right after a stun; it hurts more the more damage they took while it was on.",
    "tips": [
      "Pull the small camp to your lane when the wave is too far forward.",
      "Voodoo Restoration heals but drains mana fast; turn it on only during a fight.",
      "Pros buy Boots of Speed at about 8 minutes and finish Magic Wand by 10."
    ],
    "avoid": "Standing in front of your creeps. Witch Doctor is slow and has no escape.",
    "ahead": "Rotate to mid with your Cask ready; the mid hero often stands near creeps.",
    "behind": "Stay near your tower, ward your jungle, and keep your carry farming."
  },
  {
    "title": "Fights around towers",
    "goal": "Arcane Boots (pros: about 15 minutes) so your whole team has mana for fights.",
    "loop": "Walk with your team, place wards before they move, and start fights with Cask. Death Ward only when the enemy cannot reach you or is stunned.",
    "tips": [
      "Death Ward is a channel: any stun stops it, so wait until their stuns are used.",
      "Stand behind trees or high ground while you channel.",
      "Maledict two or three heroes and then hit them; every hit makes the next tick hurt more."
    ],
    "avoid": "Starting Death Ward in front of a hero who can stun you. You waste your ultimate.",
    "ahead": "Help your team take towers. Death Ward hits the heroes who come to defend them.",
    "behind": "Defend under your towers; enemies who dive you walk into Cask and Death Ward."
  },
  {
    "title": "Blink in for the big Death Ward",
    "goal": "Blink Dagger (pros: about 29 minutes) to place Death Ward where the enemy cannot reach you.",
    "loop": "Wait for the fight to start, blink to a safe angle behind trees or a cliff, then Death Ward. Cask first if two enemies stand close.",
    "tips": [
      "Glimmer Cape makes you invisible while you channel; pros buy it around 25 minutes.",
      "Force Staff can push you out of danger if a hero runs at you.",
      "Keep smoke and wards; vision decides fights now."
    ],
    "avoid": "Blinking in before your team is close. You become the first target and die.",
    "ahead": "Take Roshan with your team and push high ground with Death Ward behind your creeps.",
    "behind": "Defend high ground. They must climb the ramp into your Death Ward."
  },
  {
    "title": "Stay alive and keep vision",
    "goal": "Never die first in a fight, and keep wards around Roshan and the enemy jungle.",
    "loop": "Ward, walk with your team, Cask the first enemy who shows, and Death Ward from a spot they cannot reach.",
    "tips": [
      "Solar Crest (pros: about 30 minutes) makes your carry hit harder and live longer.",
      "Buy back if your carry is alive; your Death Ward still matters late.",
      "A smoke gank on an enemy support can open the game."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead.",
    "ahead": "End the game while their heroes are dead, with Death Ward on their high ground.",
    "behind": "Defend your base and look for one good Death Ward from a safe spot."
  }
];

export default timeline;
