import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Decay lane",
    "goal": "Steal strength with Decay and win the lane for your carry.",
    "loop": "Decay the enemy laners when they stand together, and Soul Rip them when many creeps are near.",
    "tips": [
      "Phase Boots are the most common first boots.",
      "Decay makes you stronger and them weaker.",
      "Soul Rip heals an ally too."
    ],
    "avoid": "Using all your mana on Decay and having none left when they fight.",
    "ahead": "Rotate to mid and help your mid with Decay and Tombstone.",
    "behind": "Stay near your tower and pull waves for your carry."
  },
  {
    "title": "Tombstone fights",
    "goal": "Tombstone and Flesh Golem at level 6 to win fights.",
    "loop": "Join fights, drop Tombstone where they fight, and Flesh Golem.",
    "tips": [
      "Zombies slow enemies near Tombstone.",
      "Flesh Golem makes them take more damage.",
      "Soul Rip the ally who is low."
    ],
    "avoid": "Dropping Tombstone where they can kill it fast.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers with Tombstone where they push, so zombies slow the divers."
  },
  {
    "title": "Blink Dagger Tombstone",
    "goal": "Blink Dagger and Black King Bar are common items.",
    "loop": "Blink in, drop Tombstone, Flesh Golem, and Decay the group.",
    "tips": [
      "Glimmer Cape saves an ally.",
      "Decay their tank.",
      "Take Roshan with your team."
    ],
    "avoid": "Blinking in alone before your team is close enough to follow.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with Tombstone on the ramp."
  },
  {
    "title": "Late game zombies",
    "goal": "Keep Tombstone and Flesh Golem ready for the big fight.",
    "loop": "Tombstone in every big fight, and Soul Rip allies who are low.",
    "tips": [
      "Keep buyback gold if you can.",
      "Ward before fights.",
      "Heart of Tarrasque is common."
    ],
    "avoid": "Dying first before you drop Tombstone. Wait for the fight to start.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Tombstone on the ramp."
  }
];

export default timeline;
