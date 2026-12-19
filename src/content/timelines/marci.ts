import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dispose lane",
    "goal": "Help your carry win the lane and throw enemies with Dispose.",
    "loop": "Stand close to the enemy laner and Dispose them under your tower or toward your carry.",
    "tips": [
      "Phase Boots are a common first item.",
      "Rebound lets you jump onto enemies from an ally.",
      "Bodyguard gives lifesteal and damage to an ally."
    ],
    "avoid": "Using Dispose to throw enemies away from your team. Check where you stand before you throw.",
    "ahead": "Kill the offlaner with Dispose and Unleash once you reach level 6.",
    "behind": "Stay near your tower and pull waves so your carry can farm safely."
  },
  {
    "title": "Unleash ganks",
    "goal": "Unleash at level 6 and ganks in the side lanes.",
    "loop": "Rebound onto a lone hero, Dispose them toward your team, and Unleash.",
    "tips": [
      "Unleash gives very fast punches and ends with a pulse that slows.",
      "Helm of the Dominator is common for push.",
      "Bodyguard your carry in fights."
    ],
    "avoid": "Unleashing into five heroes. Pick one hero who is alone.",
    "ahead": "Take towers with your team after every gank.",
    "behind": "Defend towers and save allies with Dispose and Rebound."
  },
  {
    "title": "Black King Bar and Blink",
    "goal": "Black King Bar and Blink Dagger, the common mid game items.",
    "loop": "Blink in, Black King Bar, Dispose their key hero into your team, and Unleash.",
    "tips": [
      "Dispose a hero into your team.",
      "Rebound to escape when the fight turns.",
      "Fight near your team."
    ],
    "avoid": "Blinking in alone. Your punches kill one hero; your team must handle the rest.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and Dispose heroes who climb the ramp."
  },
  {
    "title": "Late game punches",
    "goal": "Keep Unleash ready for the big fight that decides the game.",
    "loop": "Protect your carry with Bodyguard and Unleash their weakest hero.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Dispose their carry into your team."
    ],
    "avoid": "Dying first in the fight. Wait until they use their stuns.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and throw heroes off the ramp with Dispose."
  }
];

export default timeline;
