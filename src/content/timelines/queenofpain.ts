import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shadow Strike mid",
    "goal": "Last hit, harass with Shadow Strike, and push the wave with Scream of Pain.",
    "loop": "Shadow Strike the enemy mid for damage over time, Scream of Pain the wave, and Blink away if they jump on you.",
    "tips": [
      "Power Treads (pros: about 9 minutes).",
      "Blink onto a hero and Scream of Pain for quick damage.",
      "Take every rune; Queen of Pain is strong with Haste and Double Damage."
    ],
    "avoid": "Blinking forward without mana to Blink back.",
    "ahead": "Rotate to side lanes after the rune and kill a hero with Blink and Scream.",
    "behind": "Push the wave with Scream of Pain and farm near your tower."
  },
  {
    "title": "Kaya and Sange and ganks",
    "goal": "Kaya and Sange (pros: about 18 minutes) to be tougher and cast more.",
    "loop": "Farm lanes, Blink to side lanes, and kill heroes with Shadow Strike and Scream of Pain.",
    "tips": [
      "Sonic Wave hits everyone in a cone; it is your fight spell.",
      "Blink in, Sonic Wave the group, and Blink out.",
      "Gank with your support so your combo kills."
    ],
    "avoid": "Blinking into four heroes alone. You die before your spells come back.",
    "ahead": "Keep ganking and take towers with your team.",
    "behind": "Farm safely and fight with your team near your towers."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 25 minutes) so you can cast through stuns.",
    "loop": "Wait for the fight to start, Blink in, Black King Bar, Sonic Wave the group, and Scream of Pain.",
    "tips": [
      "Aghanim's Scepter (pros: about 28 minutes) makes Sonic Wave stronger.",
      "Blink to safety if they focus you.",
      "Shadow Strike a hero who runs to slow them."
    ],
    "avoid": "Blinking in before your team is ready. Wait until they are close enough to follow you in.",
    "ahead": "Take Roshan and push high ground with your team.",
    "behind": "Defend high ground and Sonic Wave the group on the ramp."
  },
  {
    "title": "Late game burst",
    "goal": "Shiva's Guard (pros: about 36 minutes) for more fighting power.",
    "loop": "Fight with your team, Blink in after their stuns are used, Sonic Wave and Scream, then Blink out.",
    "tips": [
      "Keep buyback gold.",
      "Linken's Sphere (pros: about 38 minutes) blocks a targeted stun.",
      "Push lanes with Scream of Pain between fights."
    ],
    "avoid": "Being the first hero they see. You start fights well, but you die fast if caught.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and Sonic Wave them when they group on the ramp."
  }
];

export default timeline;
