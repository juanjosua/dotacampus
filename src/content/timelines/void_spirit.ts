import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Resonant Pulse mid",
    "goal": "Win the mid lane with Resonant Pulse and Aether Remnant, and buy Power Treads (pros: about 9 minutes).",
    "loop": "Last hit, Pulse when the enemy mid is close, and use Aether Remnant to pull them in when your trade is good.",
    "tips": [
      "Resonant Pulse hurts enemies around you and gives you a shield.",
      "Aether Remnant pulls a hero who walks into it toward the remnant.",
      "Dissimilate lets you hide for a moment and hit one of several spots.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Astral Step to chase into their tower. You have no way out after that.",
    "ahead": "Gank a side lane with Astral Step and Remnant after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and use Dissimilate to dodge their spells."
  },
  {
    "title": "Mage Slayer ganks",
    "goal": "Buy Mage Slayer (pros: about 15 minutes) and kill heroes on the side lanes with your full combo.",
    "loop": "Smoke into a lane, place Aether Remnant in their path, Astral Step through them, Pulse, and finish with Dissimilate.",
    "tips": [
      "Astral Step moves you through enemies, hits them, and slows them.",
      "Mage Slayer lowers the spell damage of the hero you hit.",
      "Dissimilate dodges many spells that are already flying at you.",
      "Ward their jungle before you gank so you know who can help."
    ],
    "avoid": "Going into a fight with no Astral Step charge left. It is your only quick way out.",
    "ahead": "Take towers with your team after every won fight, and keep ganking the lane with the weakest heroes.",
    "behind": "Farm safely near your towers and pick off heroes who walk alone, instead of joining their grouped fights."
  },
  {
    "title": "Manta Style fights",
    "goal": "Buy Manta Style (pros: about 26 minutes) and fight with your team, killing their supports first.",
    "loop": "Wait at the edge of the fight for their stuns, then Astral Step in, Remnant a support, and Pulse while you hit them.",
    "tips": [
      "Manta Style removes many debuffs, such as slows and silences.",
      "Kill their supports first; they hold the saves and stuns.",
      "Ward around Roshan before your team goes there.",
      "Dissimilate dodges their biggest spell if you time it."
    ],
    "avoid": "Being the first hero they see in a fight. Wait until their stuns are used on someone else.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, and catch heroes who chase too far with Remnant."
  },
  {
    "title": "Late game assassin",
    "goal": "Kill one key hero in every big fight with Eye of Skadi (pros: about 35 minutes) and your full combo.",
    "loop": "Wait for their stuns, then jump on their carry or support with Astral Step, Remnant and Pulse, and get out with Dissimilate.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Black King Bar and Parasma are common late items.",
      "Dodge their biggest stun with Dissimilate as it flies at you.",
      "Kill their supports first so their carry has no saves."
    ],
    "avoid": "Being caught alone while farming. Their team will hunt you first in the late game.",
    "ahead": "End the game while their heroes are dead, and use Astral Step to reach buybacks.",
    "behind": "Defend your base and kill the first hero who walks up the ramp alone."
  }
];

export default timeline;
