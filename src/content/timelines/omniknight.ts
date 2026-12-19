import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Purification offlane",
    "goal": "Take experience, harass with Purification, and keep your support alive.",
    "loop": "Purification an ally or yourself next to the enemy; it heals and hurts heroes around. Hammer of Purity adds damage to your hits.",
    "tips": [
      "Phase Boots (pros: about 7 minutes).",
      "Repel protects from magic and heals an ally.",
      "Guardian Angel at level 6 makes your team immune to physical damage."
    ],
    "avoid": "Using Purification on yourself when an ally needs it more.",
    "ahead": "Kill the enemy support with Hammer of Purity and Purification.",
    "behind": "Farm the camps near your lane and stay alive."
  },
  {
    "title": "Armlet and team saves",
    "goal": "Armlet of Mordiggian (pros: about 16 minutes) and Harpoon (about 20).",
    "loop": "Walk with your team, Repel the ally who gets stunned, and Purification to heal and hurt.",
    "tips": [
      "Guardian Angel stops physical damage; use it when their carry hits your team.",
      "Harpoon pulls you to a hero.",
      "Repel removes stuns from an ally."
    ],
    "avoid": "Using Guardian Angel too early, before their carry hits.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Defend towers and save the allies the enemy dives."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger and Black King Bar (pros: about 24-29 minutes).",
    "loop": "Blink in, Purification the group, and Guardian Angel your team when their carry hits.",
    "tips": [
      "Black King Bar keeps you casting.",
      "Purification heals and hurts at once.",
      "Repel your carry."
    ],
    "avoid": "Blinking in before your team. Wait until they are close enough to follow you in.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and save your carry."
  },
  {
    "title": "Late game protector",
    "goal": "Sange and Yasha (pros: about 28 minutes) to fight longer.",
    "loop": "Stay with your carry, Repel and Purification them, and Guardian Angel when they are hit.",
    "tips": [
      "Keep buyback gold.",
      "Hit the enemy support."
    ],
    "avoid": "Leaving your carry alone.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and keep your carry alive."
  }
];

export default timeline;
