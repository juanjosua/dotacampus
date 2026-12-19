import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sacred Arrow and roaming",
    "goal": "Help your lane win, then roam with Sacred Arrow and Leap.",
    "loop": "Sacred Arrow stuns longer the farther it flies; shoot it from fog at a hero who stands still. Starstorm hurts heroes near you.",
    "tips": [
      "Urn of Shadows (pros: about 7 minutes) heals allies and hurts enemies.",
      "Leap jumps you forward; use it to escape or to reach a hero.",
      "Moonlight Shadow at level 6 makes your whole team invisible."
    ],
    "avoid": "Shooting Sacred Arrow through creeps. It stops at the first unit.",
    "ahead": "Roam to mid and kill the enemy mid with Sacred Arrow.",
    "behind": "Stay near your lane, ward, and keep your carry farming."
  },
  {
    "title": "Moonlight Shadow ganks",
    "goal": "Arcane Boots or Tranquil Boots (pros: about 13 minutes) and Spirit Vessel (about 18).",
    "loop": "Moonlight Shadow your team before a fight, walk in invisible, and Sacred Arrow the hero who runs.",
    "tips": [
      "Moonlight Shadow can save your team when they are caught.",
      "Leap gives your allies attack speed.",
      "Ward the enemy jungle."
    ],
    "avoid": "Using Moonlight Shadow when the enemy has Sentry Wards up.",
    "ahead": "Keep ganking with your team and take towers.",
    "behind": "Defend towers and save your team with Moonlight Shadow."
  },
  {
    "title": "Eul's Scepter and fights",
    "goal": "Eul's Scepter (pros: about 23 minutes) to set up Sacred Arrow.",
    "loop": "Eul's a hero, then shoot Sacred Arrow to land when they fall.",
    "tips": [
      "Rod of Atos (pros: about 21 minutes) roots a hero for your arrow.",
      "Ward around Roshan.",
      "Leap away from jumpers."
    ],
    "avoid": "Walking into fog alone to ward. One stun and you are dead before your team can help.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and arrow the hero who climbs."
  },
  {
    "title": "Late game support",
    "goal": "Wards and Moonlight Shadow for every fight.",
    "loop": "Ward, walk with your team, and Moonlight Shadow before the fight.",
    "tips": [
      "Keep buyback gold.",
      "Sacred Arrow their carry."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base, keep wards near the ramp, and wait for them to make a mistake."
  }
];

export default timeline;
