import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sticky Napalm offlane",
    "goal": "Harass with Sticky Napalm and Flamebreak, and take experience safely.",
    "loop": "Stack Sticky Napalm on the enemy hero and wave, then hit them; each stack adds damage and slows them more.",
    "tips": [
      "Tranquil Boots (pros: about 7 minutes).",
      "Firefly lets you fly over trees and burns the ground.",
      "Flamebreak pushes enemies back and burns them."
    ],
    "avoid": "Using all your mana on harass and having none for Flaming Lasso.",
    "ahead": "Kill the enemy support with Napalm and Lasso.",
    "behind": "Farm the camps near your lane with Firefly."
  },
  {
    "title": "Blink Dagger and Lasso",
    "goal": "Blink Dagger (pros: about 15 minutes) to Lasso a key hero.",
    "loop": "Firefly over trees, blink onto a hero, Flaming Lasso them, and drag them to your team.",
    "tips": [
      "Lasso drags the hero behind you; fly to your team or tower.",
      "Sticky Napalm the group before you Lasso.",
      "Force Staff (pros: about 21 minutes) helps you drag them farther."
    ],
    "avoid": "Lassoing a hero into their own team.",
    "ahead": "Keep catching heroes and take towers.",
    "behind": "Farm safely and save Lasso to defend."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 24 minutes) to blink in without being stopped.",
    "loop": "Black King Bar, blink in, Lasso their carry, and drag them into your team.",
    "tips": [
      "Boots of Bearing (pros: about 25 minutes) help your team move faster.",
      "Sticky Napalm the group for your team's damage.",
      "Lasso stops a hero who channels."
    ],
    "avoid": "Starting a Lasso when your team is far away.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Lasso heroes who climb."
  },
  {
    "title": "Late game catches",
    "goal": "Linken's Sphere (pros: about 36 minutes) to block the first spell on you.",
    "loop": "Wait in fog, blink in, Lasso their key hero, and drag them to your team.",
    "tips": [
      "Keep buyback gold.",
      "Hurricane Pike (pros: about 34 minutes) gives you more escape."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and Lasso their carry when they climb."
  }
];

export default timeline;
