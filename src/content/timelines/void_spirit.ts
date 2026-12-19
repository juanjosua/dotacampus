import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Resonant Pulse mid",
    "goal": "Last hit, harass with Resonant Pulse, and win the rune fights.",
    "loop": "Resonant Pulse the wave and the enemy mid; it gives you a shield. Aether Remnant pulls a hero who walks through it.",
    "tips": [
      "Power Treads (pros: about 9 minutes).",
      "Astral Step at level 6 jumps you through heroes and back.",
      "Dissimilate hides you and hits the area you pick."
    ],
    "avoid": "Using Astral Step forward with no charge left to get back.",
    "ahead": "Rotate to side lanes with Aether Remnant and Astral Step.",
    "behind": "Farm the wave and the camps near mid."
  },
  {
    "title": "Mage Slayer and ganks",
    "goal": "Mage Slayer (pros: about 15 minutes) to fight spell casters.",
    "loop": "Farm, then Astral Step onto a lone hero, Aether Remnant to hold them, and Resonant Pulse.",
    "tips": [
      "Astral Step has charges; keep one to escape.",
      "Dissimilate dodges spells and hurts heroes near you.",
      "Gank with your team."
    ],
    "avoid": "Diving into a group alone.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Farm safely and join fights near your towers."
  },
  {
    "title": "Manta Style and fights",
    "goal": "Manta Style (pros: about 26 minutes) to remove slows and survive.",
    "loop": "Wait for the fight, Astral Step in, Aether Remnant the group, Dissimilate and Resonant Pulse.",
    "tips": [
      "Aghanim's Scepter (pros: about 27 minutes) adds more power.",
      "Hit their backline after their stuns are used.",
      "Black King Bar (pros: about 32 minutes) keeps you safe."
    ],
    "avoid": "Using all your Astral Steps to go in.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and catch heroes who climb the ramp."
  },
  {
    "title": "Late game",
    "goal": "Eye of Skadi (pros: about 35 minutes) to slow and survive.",
    "loop": "Fight with your team, jump in, and kill their weakest hero.",
    "tips": [
      "Keep buyback gold.",
      "Parasma (pros: about 40 minutes) adds more damage."
    ],
    "avoid": "Getting caught with no Astral Step charges.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and catch heroes who walk up first."
  }
];

export default timeline;
