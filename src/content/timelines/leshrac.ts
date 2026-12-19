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
    "avoid": "Using all your mana on the wave and having none left for Split Earth when they gank you.",
    "ahead": "Take the tower with Diabolic Edict while their mid is back at the fountain.",
    "behind": "Farm the wave near your tower with Lightning Storm and wait for Blink Dagger."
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
    "ahead": "Take towers with your team; Edict kills buildings fast when no creeps are near.",
    "behind": "Farm safe lanes and defend towers with Split Earth on the heroes who dive."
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
    "avoid": "Blinking in before your team. You are strong only when they follow you in.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground with Pulse Nova on the ramp."
  },
  {
    "title": "Late game mana",
    "goal": "Keep your mana high for long fights; Pulse Nova needs it every second.",
    "loop": "Fight with your team, Pulse Nova on in the group, Split Earth the runners.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with Edict.",
      "Avoid heroes who burn mana."
    ],
    "avoid": "Running out of mana in the middle of the fight. Pulse Nova turns off and you do little.",
    "ahead": "End the game while their heroes are dead; Edict takes the last buildings fast.",
    "behind": "Defend your base with Pulse Nova on the ramp, where they must stand close together."
  }
];

export default timeline;
