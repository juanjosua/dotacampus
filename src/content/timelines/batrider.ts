import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sticky Napalm offlane",
    "goal": "Harass the enemy safe lane with Sticky Napalm and Flamebreak, and buy Tranquil Boots (pros: about 7 minutes).",
    "loop": "Stack Sticky Napalm on the enemy laners, hit them when they walk up, and stay near the wave for experience.",
    "tips": [
      "Sticky Napalm slows enemies and makes every hit you land hurt more.",
      "Flamebreak knocks enemies back and burns them.",
      "Firefly lets you fly over trees and burns the ground behind you.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Flying deep into their lane without vision. Batrider is fragile before items.",
    "ahead": "Push their T1 with your support and take their jungle camps with Firefly.",
    "behind": "Stay near the wave, stack Napalm from range, and wait for Drum of Endurance."
  },
  {
    "title": "Blink Dagger and Lasso",
    "goal": "Buy Drum of Endurance (pros: about 10 minutes) and Blink Dagger (pros: about 15 minutes), and drag heroes into your team with Flaming Lasso.",
    "loop": "Smoke with your team, Firefly over trees, Blink to their key hero, Lasso them, and fly back to your team.",
    "tips": [
      "Flaming Lasso drags a hero behind you and stops them from doing anything.",
      "Fly the Lassoed hero toward your team, not away.",
      "Ward their jungle before you gank so you can find a target.",
      "Sticky Napalm first so your team does more damage."
    ],
    "avoid": "Lassoing a hero while their whole team can stun you. Pick a target on the edge.",
    "ahead": "Take towers with your team after every won fight, and keep catching heroes with Lasso.",
    "behind": "Defend towers with your team and Lasso the first hero who dives into your base."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 24 minutes) so their stuns cannot break your Lasso.",
    "loop": "Hide in the fog, Blink in with Black King Bar, Lasso their carry, and drag them into your team.",
    "tips": [
      "Black King Bar keeps you safe while you drag their carry.",
      "Force Staff helps you drag them even farther.",
      "Ward around Roshan before your team goes there.",
      "Napalm their team before the fight to soften them."
    ],
    "avoid": "Blinking in before your team is ready to follow. Lasso only wins if your team kills the target.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Lasso the hero who walks up first."
  },
  {
    "title": "Late game catches",
    "goal": "Pick off their key hero with Lasso in every big fight, and buy Linken's Sphere or Hurricane Pike, common late items.",
    "loop": "Stay hidden near your team, wait for their saves to be used, then Lasso their carry into your team.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Lasso their support if their carry has Black King Bar.",
      "Firefly over trees to reach heroes at the back.",
      "Sticky Napalm their whole team before the fight starts."
    ],
    "avoid": "Dying first before you cast Lasso. Stay hidden until they show their saves.",
    "ahead": "End the game while their heroes are dead, with Lasso ready for their buybacks.",
    "behind": "Defend your base and drag the first hero who walks up the ramp into your team."
  }
];

export default timeline;
