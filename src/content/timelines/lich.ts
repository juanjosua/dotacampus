import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Frost Blast and Frost Shield lane",
    "goal": "Win the lane with Frost Blast harass, keep your carry alive with Frost Shield, and buy Tranquil Boots (pros: about 9 minutes).",
    "loop": "Frost Blast the enemy laner who walks up, Frost Shield your carry when they are hit, and pull the small camp to fix the lane.",
    "tips": [
      "Frost Blast hurts and slows a hero and the enemies around them.",
      "Frost Shield lowers the damage your ally takes from attacks and hurts and slows enemies near them.",
      "Sinister Gaze pulls a hero toward you and drains their mana.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Spending all your mana on harass early. Keep enough for Frost Shield when they dive.",
    "ahead": "Rotate to mid at level 6 and gank with Chain Frost and Frost Blast.",
    "behind": "Stay near your tower, Frost Shield your carry, and pull waves so the lane stays close to you."
  },
  {
    "title": "Chain Frost fights",
    "goal": "Use Chain Frost at level 6 to hurt and slow their whole team when they stand close together.",
    "loop": "Smoke with your team, find heroes who stand close, and cast Chain Frost so it bounces between them many times.",
    "tips": [
      "Chain Frost bounces between enemies close to each other, slowing and hurting each one.",
      "Cast it on a hero next to other enemies so it keeps bouncing.",
      "Ward their jungle before you gank so you can find a target.",
      "Sinister Gaze can pull a hero into your team."
    ],
    "avoid": "Casting Chain Frost on a hero who stands alone. It needs other enemies nearby to bounce.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes with Chain Frost.",
    "behind": "Defend towers with your team and Chain Frost the divers who stand close under your tower."
  },
  {
    "title": "Blink Dagger and team fights",
    "goal": "Buy Blink Dagger (pros: about 26 minutes) and catch heroes with Sinister Gaze from the fog.",
    "loop": "Blink close, pull a hero into your team with Sinister Gaze, then Chain Frost their group when they come to help.",
    "tips": [
      "Blink Dagger and Sinister Gaze catch a hero who thinks they are safe.",
      "Force Staff and Glimmer Cape keep you alive after you cast.",
      "Ward around Roshan before your team goes there.",
      "Frost Shield the ally they focus in the fight."
    ],
    "avoid": "Blinking in before your team is ready to follow. Lich dies fast when caught alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Chain Frost bounces between heroes who push together."
  },
  {
    "title": "Late game support",
    "goal": "Bounce Chain Frost through their team in every big fight and keep your carry safe with Frost Shield.",
    "loop": "Stand behind your team, Frost Shield the ally they hit, and cast Chain Frost when their heroes bunch up.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter is a common late item.",
      "Chain Frost on their high-ground ramp catches heroes who stand close.",
      "Frost Shield your carry right before their damage lands."
    ],
    "avoid": "Dying first before you cast Chain Frost. Stay behind your team until they commit.",
    "ahead": "End the game while their heroes are dead, with Chain Frost ready for their buybacks.",
    "behind": "Defend your base and Chain Frost the group that walks up the ramp together."
  }
];

export default timeline;
