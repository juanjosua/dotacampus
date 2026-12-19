import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Battery Assault lane",
    "goal": "Win the lane with Battery Assault and Power Cogs, and buy Tranquil Boots (pros: about 13 minutes).",
    "loop": "Walk up to the enemy laners with Battery Assault on, trap one in Power Cogs, and let your carry hit them.",
    "tips": [
      "Battery Assault hurts and mini-stuns a nearby enemy every second.",
      "Power Cogs trap heroes inside a ring.",
      "Rocket Flare gives vision and hurts enemies in an area.",
      "A Magic Wand is common early (pros: about 10 minutes)."
    ],
    "avoid": "Trapping yourself in Cogs with their whole lane. Trap only the hero your carry can kill.",
    "ahead": "Rotate to mid at level 6 and gank with Hookshot and Battery Assault.",
    "behind": "Stay near your tower and trap the hero who dives your carry with Power Cogs."
  },
  {
    "title": "Hookshot ganks",
    "goal": "Gank lanes with Hookshot, and buy Solar Crest or Force Staff, common items here.",
    "loop": "Smoke with your team, Hookshot the target, turn on Battery Assault, and trap them in Cogs.",
    "tips": [
      "Hookshot flies you to the first unit it hits and stuns enemies near it.",
      "Rocket Flare can scout Roshan and their jungle.",
      "Ward their jungle before you gank so you can find a target.",
      "Battery Assault before Hookshot so it hurts when you land."
    ],
    "avoid": "Hooking into their whole team. You fly in and get stuck with no escape.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Hookshot.",
    "behind": "Defend towers with your team and Cog the divers under your tower."
  },
  {
    "title": "Fights and Cogs",
    "goal": "Catch their backline with Hookshot in fights, and trap their key hero with Power Cogs.",
    "loop": "Stand near your team, Hookshot their support or carry, trap them in Cogs, and let your team follow.",
    "tips": [
      "Cogs can split their team in a fight.",
      "Rocket Flare finishes heroes who run with low health.",
      "Ward around Roshan before your team goes there.",
      "Force Staff saves allies or moves you out."
    ],
    "avoid": "Hookshot with no team behind you. Wait until your team can follow you in.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Hookshot the first hero who walks up."
  },
  {
    "title": "Late game support",
    "goal": "Catch their key hero with Hookshot in every big fight, and buy Force Staff (pros: about 39 minutes).",
    "loop": "Stay near your team, Hookshot their carry or support when your team is ready, and trap them in Cogs.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Blink Dagger and Eul's Scepter of Divinity are common late items.",
      "Rocket Flare their base to see buybacks.",
      "Cog their key hero away from their team."
    ],
    "avoid": "Dying first before you cast Hookshot. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Hookshot ready for their buybacks.",
    "behind": "Defend your base and Hookshot the first hero who walks up the ramp."
  }
];

export default timeline;
