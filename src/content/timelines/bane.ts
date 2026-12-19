import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Brain Sap and Enfeeble lane",
    "goal": "Keep your carry alive, harass with Brain Sap, and set up kills with Nightmare.",
    "loop": "Brain Sap an enemy to hurt them and heal yourself. Nightmare a hero who dives your carry; it puts them to sleep.",
    "tips": [
      "Magic Wand and Arcane Boots (pros: about 7-12 minutes).",
      "Enfeeble lowers the enemy's damage; use it on the hero who hits your carry.",
      "Fiend's Grip at level 6 holds and drains a hero; it is a channel."
    ],
    "avoid": "Using Fiend's Grip when another enemy can stun you.",
    "ahead": "Rotate to mid with Nightmare and Fiend's Grip.",
    "behind": "Stay near your tower, ward, and keep your carry farming."
  },
  {
    "title": "Fiend's Grip and ganks",
    "goal": "Arcane Boots (pros: about 12 minutes) and Tranquil Boots (about 15) so your team has mana.",
    "loop": "Ward before fights, Nightmare a hero, then Fiend's Grip their carry while your team hits.",
    "tips": [
      "Fiend's Grip stops the hero from acting.",
      "Nightmare can save an ally from a dive.",
      "Stand behind trees while you channel."
    ],
    "avoid": "Starting Fiend's Grip in front of a hero who can stun you.",
    "ahead": "Help your team take towers and ward ahead so nobody gets caught.",
    "behind": "Defend under your towers and save allies with Nightmare."
  },
  {
    "title": "Aether Lens and big grips",
    "goal": "Aether Lens (pros: about 24 minutes) for more range.",
    "loop": "Stand back, wait for their carry to show, and Fiend's Grip them from far.",
    "tips": [
      "Aghanim's Shard (pros: about 26 minutes) gives more power.",
      "Glimmer Cape keeps you safe while you channel.",
      "Ward around Roshan."
    ],
    "avoid": "Walking into fog alone to ward.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and grip the hero who climbs first."
  },
  {
    "title": "Late game control",
    "goal": "Blink Dagger (pros: about 29 minutes) to grip from fog.",
    "loop": "Hide near the fight, blink in, and Fiend's Grip their carry.",
    "tips": [
      "Keep buyback gold.",
      "Aghanim's Scepter (pros: about 34 minutes) gives more power."
    ],
    "avoid": "Gripping a hero their team can save easily.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and grip their carry on the ramp."
  }
];

export default timeline;
