import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Eidolons and jungle farm",
    "goal": "Farm with Demonic Summoning and stay safe until Blink Dagger.",
    "loop": "Summon Eidolons and farm camps and waves. Malefice stuns a hero again and again; use it when an enemy comes close.",
    "tips": [
      "Drum of Endurance (pros: about 7 minutes).",
      "Eidolons split after a few hits; more Eidolons, faster farm.",
      "Midnight Pulse hurts heroes inside it."
    ],
    "avoid": "Fighting early. Enigma is weak until Blink Dagger.",
    "ahead": "Farm fast and push the lane with Eidolons.",
    "behind": "Farm the jungle with Eidolons and stay away from fights."
  },
  {
    "title": "Blink Dagger and Black Hole",
    "goal": "Blink Dagger (pros: about 14 minutes) for your first Black Hole.",
    "loop": "Wait in fog, blink in when the enemy stands together, and Black Hole them.",
    "tips": [
      "Black Hole pulls and stuns everyone near you; it is a channel.",
      "Midnight Pulse before Black Hole for more damage.",
      "Tell your team before you blink."
    ],
    "avoid": "Blinking in on one hero. Black Hole is worth the most on three or more.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Black Hole to defend a tower."
  },
  {
    "title": "Black King Bar and big Black Holes",
    "goal": "Black King Bar (pros: about 25 minutes) so stuns cannot stop your channel.",
    "loop": "Black King Bar, blink in, Midnight Pulse, and Black Hole the group.",
    "tips": [
      "Black King Bar first; it stops a stun from ending Black Hole.",
      "Fight near Roshan; enemies stand close in the pit.",
      "Hide in fog until the fight starts."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Black Hole them on the ramp."
  },
  {
    "title": "Late game Black Hole",
    "goal": "Aghanim's Scepter (pros: about 35 minutes) and Refresher Orb (about 45).",
    "loop": "Hide near the fight, wait for them to group, then Black Hole.",
    "tips": [
      "Keep buyback gold.",
      "Refresher Orb gives a second Black Hole."
    ],
    "avoid": "Using Black Hole on a split enemy.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Black Hole them on the ramp."
  }
];

export default timeline;
