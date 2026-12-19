import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Crypt Swarm mid",
    "goal": "Push the wave with Crypt Swarm, take the runes, and keep the enemy mid low.",
    "loop": "Crypt Swarm hits the wave and the hero behind it. Spirit Siphon a hero to drain health while you stay back.",
    "tips": [
      "Power Treads (pros: about 7 minutes).",
      "Silence stops the enemy mid from casting back at you.",
      "Push the wave first, then walk to the rune."
    ],
    "avoid": "Siphoning a hero who can walk at you and stun you.",
    "ahead": "Push the tower with Exorcism at level 6.",
    "behind": "Push the wave with Crypt Swarm and farm near your tower."
  },
  {
    "title": "Exorcism tower push",
    "goal": "Blink Dagger (pros: about 18 minutes) and take towers with Exorcism.",
    "loop": "Group with your team, Exorcism at the tower, and Crypt Swarm the heroes who come to defend.",
    "tips": [
      "Exorcism spirits hit buildings and heroes; stand close to what you want to hit.",
      "Silence a group before your team jumps in.",
      "Spirit Siphon keeps you alive while you fight."
    ],
    "avoid": "Using Exorcism far from towers or heroes; it wastes your cooldown.",
    "ahead": "Take a tower every time Exorcism is ready.",
    "behind": "Defend towers with Exorcism; they cannot push through it."
  },
  {
    "title": "Black King Bar and big pushes",
    "goal": "Kaya and Sange and Black King Bar (pros: about 23-25 minutes).",
    "loop": "Blink in with Exorcism, Black King Bar, and stay near the enemy while spirits hit them.",
    "tips": [
      "Aghanim's Scepter (pros: about 28 minutes) makes your pushes stronger.",
      "Silence their main caster before you blink in.",
      "Take Roshan with your team; Exorcism helps."
    ],
    "avoid": "Blinking in before your team. You need time inside the fight for Exorcism to work.",
    "ahead": "Take Roshan and push high ground with Exorcism.",
    "behind": "Defend high ground with Exorcism on the ramp."
  },
  {
    "title": "Last pushes",
    "goal": "Shiva's Guard (pros: about 30 minutes) to fight longer and slow the enemy.",
    "loop": "Push with your team, Exorcism at every tower, and Silence before fights.",
    "tips": [
      "Keep buyback gold.",
      "Spirit Siphon several heroes to heal in long fights."
    ],
    "avoid": "Using Exorcism when your team is not there to take the building.",
    "ahead": "End the game while Exorcism is up.",
    "behind": "Defend your base and push back after one won fight."
  }
];

export default timeline;
