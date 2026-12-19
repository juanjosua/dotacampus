import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shadow Strike mid",
    "goal": "Win mid with Shadow Strike and Scream of Pain, and buy Power Treads (pros: about 9 minutes).",
    "loop": "Last hit, Shadow Strike the enemy mid, and Blink in with Scream of Pain when they are low.",
    "tips": [
      "Shadow Strike hurts and slows a hero over time.",
      "Blink jumps you a short distance in any direction.",
      "Scream of Pain hurts every enemy around you.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Blink only to farm. Keep it ready to escape a gank from the side lanes.",
    "ahead": "Gank a side lane with Blink and Sonic Wave after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and save Blink to escape when they gank you."
  },
  {
    "title": "Kaya and Sange and ganks",
    "goal": "Buy Kaya and Sange (pros: about 18 minutes) and gank side lanes with Blink.",
    "loop": "Blink onto a hero, Shadow Strike, Scream of Pain, and Sonic Wave to finish them.",
    "tips": [
      "Sonic Wave hurts every enemy in a wide cone in front of you.",
      "Kaya and Sange makes your spells hurt more.",
      "Ward their jungle before you gank so you can find a target.",
      "Blink out right after the kill before help comes."
    ],
    "avoid": "Ganking with low mana. You need mana for Blink to escape when they turn on you.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk alone."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 25 minutes) and burst their supports with Sonic Wave in fights.",
    "loop": "Wait for their stuns, Blink onto their backline, turn on Black King Bar, Scream of Pain, and Sonic Wave their group.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Sonic Wave hits many heroes in a cone, so aim it through their group.",
      "Ward around Roshan before your team goes there.",
      "Blink out of the fight when it turns bad."
    ],
    "avoid": "Being the first hero in a fight. Wait for their stuns to land on someone else.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Blink onto the heroes who walk up alone."
  },
  {
    "title": "Late game burst",
    "goal": "Burst their heroes in every big fight, and buy Aghanim's Scepter (pros: about 28 minutes) or Shiva's Guard.",
    "loop": "Wait for their stuns, Blink in, Sonic Wave their group, Scream of Pain, and Blink out before they catch you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Linken's Sphere and Aeon Disk keep you alive against burst.",
      "Blink out after your combo instead of staying in.",
      "Kill their supports first; they hold the stuns."
    ],
    "avoid": "Dying first before you cast Sonic Wave. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Blink to reach the ones who buy back.",
    "behind": "Defend your base and Sonic Wave the group that walks up the ramp."
  }
];

export default timeline;
