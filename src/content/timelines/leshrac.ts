import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lightning Storm mid",
    "goal": "Last hit, push with Lightning Storm, and stun with Split Earth.",
    "loop": "Lightning Storm the wave and the enemy mid. Split Earth a hero who stands still.",
    "tips": [
      "Arcane Boots are the usual first boots.",
      "Diabolic Edict hits buildings when no other enemies are near.",
      "Nihilism disarms enemies near you."
    ],
    "avoid": "Using all your mana on the wave.",
    "ahead": "Take the tower with Diabolic Edict.",
    "behind": "Farm the wave near your tower."
  },
  {
    "title": "Blink Dagger and pushes",
    "goal": "Blink Dagger and Kaya and Sange for fights and pushes.",
    "loop": "Push lanes with Edict and Storm, then blink into fights with Pulse Nova on.",
    "tips": [
      "Pulse Nova drains mana every second; turn it off after fights.",
      "Split Earth has a short delay.",
      "Take towers fast."
    ],
    "avoid": "Leaving Pulse Nova on with no enemies near.",
    "ahead": "Take towers with your team.",
    "behind": "Farm and defend with Split Earth."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar so you can stand in the middle.",
    "loop": "Blink in, Black King Bar, Split Earth, Pulse Nova, and walk into the group.",
    "tips": [
      "Stand where the most enemies are.",
      "Nihilism stops their carry from hitting.",
      "Bloodstone or Shiva's Guard are common."
    ],
    "avoid": "Blinking in before your team.",
    "ahead": "Take Roshan and push.",
    "behind": "Defend high ground with Pulse Nova on the ramp."
  },
  {
    "title": "Late game",
    "goal": "Keep your mana high for long fights.",
    "loop": "Fight with your team, Pulse Nova on in the group, Split Earth the runners.",
    "tips": [
      "Keep buyback.",
      "Push buildings with Edict.",
      "Avoid heroes who burn mana."
    ],
    "avoid": "Running out of mana in the fight.",
    "ahead": "End the game.",
    "behind": "Defend your base with Pulse Nova."
  }
];

export default timeline;
