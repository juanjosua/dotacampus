import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shackles in lane",
    "goal": "Hold enemies with Shackles and Hex so your carry can hit them.",
    "loop": "Ether Shock creeps and heroes, and Shackle an enemy who walks close.",
    "tips": [
      "Tranquil Boots are the most common first item.",
      "Shackles hold a hero while you channel.",
      "Hex makes a hero harmless."
    ],
    "avoid": "Using Shackles where enemies can stun you to break it.",
    "ahead": "Rotate to mid with Hex and Shackles to kill the enemy mid.",
    "behind": "Stay near your tower, pull waves, and Hex the hero who dives your carry."
  },
  {
    "title": "Ganks and pushes",
    "goal": "Mass Serpent Ward at level 6 to take towers fast.",
    "loop": "Gank side lanes with Hex and Shackles, then push towers with wards.",
    "tips": [
      "Wards hit buildings hard.",
      "Hex then Shackle holds a hero long.",
      "Blink Dagger is common."
    ],
    "avoid": "Walking into fog alone. You have little health and die fast.",
    "ahead": "Take towers with Mass Serpent Ward while their heroes are elsewhere.",
    "behind": "Defend towers with wards that block their path and hit their creeps."
  },
  {
    "title": "Blink Dagger holds",
    "goal": "Blink Dagger and Aether Lens are common items.",
    "loop": "Blink in, Hex their key hero, Shackle them, and drop wards around them.",
    "tips": [
      "Glimmer Cape saves an ally.",
      "Force Staff is common.",
      "Wards block their path."
    ],
    "avoid": "Blinking in alone before your team is close enough to follow.",
    "ahead": "Take Roshan, then push high ground with wards.",
    "behind": "Defend high ground with wards on the ramp."
  },
  {
    "title": "Late game disables",
    "goal": "Black King Bar and Refresher Orb are common late items.",
    "loop": "Hex and Shackle their key hero in every fight.",
    "tips": [
      "Keep buyback gold if you can.",
      "Ward before fights.",
      "Push buildings with wards."
    ],
    "avoid": "Dying first before you cast Hex. Stay hidden until they show.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with wards on the ramp."
  }
];

export default timeline;
