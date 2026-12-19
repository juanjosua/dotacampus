import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Offlane with Crush",
    "goal": "Take experience, stun with Slithereen Crush, and stay alive.",
    "loop": "Hit creeps. When an enemy hero comes close, Guardian Sprint in and Crush them.",
    "tips": [
      "Magic Wand (pros: about 4 minutes) helps you last.",
      "Bash of the Deep stuns after a few hits.",
      "Guardian Sprint makes you very fast."
    ],
    "avoid": "Sprinting in under the enemy tower. The tower kills you before Bash stuns.",
    "ahead": "Kill the enemy support and push the tower.",
    "behind": "Farm camps near your lane and wait for Blink Dagger."
  },
  {
    "title": "Blink Dagger fights",
    "goal": "Power Treads (pros: about 8 minutes) and Blink Dagger (about 13).",
    "loop": "Blink in, Crush the group, Corrosive Haze their carry, and hit.",
    "tips": [
      "Haze shows the target on the map.",
      "Haze removes armor; your team hits harder.",
      "Smoke with your team to start fights."
    ],
    "avoid": "Blinking in before your team is close. They must follow you right away.",
    "ahead": "Take towers with your team after every fight.",
    "behind": "Defend towers and Crush the heroes who dive them, then let your team hit."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar (pros: about 25 minutes) to stay in fights.",
    "loop": "Blink in, Black King Bar, Crush, Haze, and hit their carry.",
    "tips": [
      "Aghanim's Scepter (about 35 minutes) is common.",
      "Haze their carry first.",
      "Take Roshan fast with Haze."
    ],
    "avoid": "Using Black King Bar too early before their stuns.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and Crush heroes on the ramp."
  },
  {
    "title": "Late game initiator",
    "goal": "Keep Blink and Black King Bar ready for the big fight.",
    "loop": "Blink in, Crush, Haze their carry, and let your team follow.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Assault Cuirass is a common late item.",
      "Haze shows invisible heroes."
    ],
    "avoid": "Blinking in alone. You start fights; you do not win them alone.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Crush heroes on the ramp."
  }
];

export default timeline;
