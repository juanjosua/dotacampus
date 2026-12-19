import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Acorn Shot and Bushwhack lane",
    "goal": "Help your lane with Acorn Shot harass and Bushwhack traps, and buy Boots of Speed (pros: about 6 minutes).",
    "loop": "Acorn Shot the enemy laners when they walk up, Bushwhack them when they stand near trees, and pull the small camp.",
    "tips": [
      "Acorn Shot bounces between enemies and plants a tree.",
      "Bushwhack nets enemies to nearby trees and stuns them.",
      "Scurry makes you run faster for a short time, which is your way out.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Casting Bushwhack where there are no trees. Plant one with Acorn Shot first.",
    "ahead": "Rotate to mid at level 6 and gank with Sharpshooter and Bushwhack.",
    "behind": "Stay near your tower and the trees, and Bushwhack the hero who dives your carry."
  },
  {
    "title": "Ganks in the trees",
    "goal": "Gank with Bushwhack and Sharpshooter, and buy Essence Distiller (pros: about 17 minutes).",
    "loop": "Smoke into a lane, plant a tree with Acorn Shot, Bushwhack the target, and fire Sharpshooter while they are stuck.",
    "tips": [
      "Sharpshooter charges a big shot that does more damage the longer it charges.",
      "Fire Sharpshooter at a stuck hero so it cannot miss.",
      "Ward their jungle before you gank so you can find a target.",
      "Scurry away when they come for you."
    ],
    "avoid": "Charging Sharpshooter in the open where they can reach you. You cannot move fast while it charges.",
    "ahead": "Take towers with your team after every won fight, and plant trees near their tower to Bushwhack defenders.",
    "behind": "Defend towers and Bushwhack the divers when they stand near the trees beside your tower."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Buy Blink Dagger (pros: about 28 minutes) and land Bushwhack on many heroes at once.",
    "loop": "Blink to a group standing near trees, Bushwhack them, and shoot Sharpshooter at the stuck heroes.",
    "tips": [
      "Bushwhack catches many heroes along a tree line.",
      "Force Staff and Glimmer Cape keep you safe after you cast.",
      "Ward around Roshan; the pit has trees nearby for Bushwhack.",
      "Scurry away when they jump on you."
    ],
    "avoid": "Blinking in before your team can follow. Bushwhack holds them only for a moment.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and the trees, where Bushwhack is easy to land."
  },
  {
    "title": "Late game support",
    "goal": "Bushwhack their team in every big fight and finish heroes with Sharpshooter from far away.",
    "loop": "Stay near trees behind your team, Bushwhack their group when they walk close to trees, and Sharpshooter the stuck heroes.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Scythe of Vyse is a common late item.",
      "Plant trees with Acorn Shot to set up Bushwhack anywhere.",
      "Keep Scurry ready for when they jump on you, and run into the trees."
    ],
    "avoid": "Dying first before you cast Bushwhack. Stay hidden in the trees until they commit.",
    "ahead": "End the game while their heroes are dead, with Sharpshooter on the heroes who buy back.",
    "behind": "Defend your base and Bushwhack them against the trees beside your ramp."
  }
];

export default timeline;
