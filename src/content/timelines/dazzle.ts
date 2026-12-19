import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Poison Touch and Shadow Wave lane",
    "goal": "Keep your carry alive, slow enemies with Poison Touch, and heal with Shadow Wave.",
    "loop": "Poison Touch a hero who trades with your carry. Shadow Wave your carry when they are low; it also hurts enemies near them.",
    "tips": [
      "Boots of Speed (pros: about 7 minutes).",
      "Shallow Grave stops an ally from dying for a few seconds.",
      "Nothl Projection at level 6 sends your soul to cast from safety."
    ],
    "avoid": "Using Shallow Grave too early. Wait until the ally would really die.",
    "ahead": "Rotate to mid with Poison Touch and Shallow Grave ready, and set up a kill.",
    "behind": "Stay near your tower, ward your side, and keep your carry farming with your heals."
  },
  {
    "title": "Arcane Boots and saves",
    "goal": "Arcane Boots (pros: about 17 minutes) and Holy Locket (about 20) so you can heal and save often.",
    "loop": "Ward ahead of your team, walk just behind your cores, and Shallow Grave the first ally the enemy jumps on.",
    "tips": [
      "Shadow Wave heals the ally you cast it on and bounces to allies near them.",
      "Holy Locket makes your heals stronger for the whole team.",
      "Poison Touch slows a hero who chases your team."
    ],
    "avoid": "Standing at the front of the fight. If they kill you first, nobody saves your carry.",
    "ahead": "Help your team take towers; Shallow Grave lets your cores dive the tower safely.",
    "behind": "Defend under your towers and keep your cores alive when the enemy dives them."
  },
  {
    "title": "Glimmer Cape and team fights",
    "goal": "Glimmer Cape (pros: about 25 minutes) so you can stay alive while you save others.",
    "loop": "Stand behind your team, Shallow Grave the ally they focus, Shadow Wave the group, and Glimmer yourself when they turn on you.",
    "tips": [
      "Watch the enemy's big spells; Shallow Grave right before the damage lands.",
      "Ward around Roshan before your team starts it.",
      "Nothl Projection lets you cast from a safe place."
    ],
    "avoid": "Walking into fog alone to ward. One stun and your team loses its saves.",
    "ahead": "Take Roshan with your team and push high ground; Shallow Grave lets your cores take risks.",
    "behind": "Defend high ground and keep your carry alive until they make a mistake."
  },
  {
    "title": "Late game saves",
    "goal": "Blink Dagger (pros: about 34 minutes) to reach the ally who needs Shallow Grave.",
    "loop": "Stay near your carry, save them when they are low, and heal the group after each part of the fight.",
    "tips": [
      "Keep buyback gold; you are key to every late fight.",
      "Save Shallow Grave for the ally the enemy wants to kill most.",
      "Ward the paths around the high ground before you push."
    ],
    "avoid": "Dying first in a fight. Stay back until they show where they will attack.",
    "ahead": "End the game while their heroes are dead, with Shallow Grave ready for your carry.",
    "behind": "Defend your base and keep your carry alive with Shallow Grave until the fight turns."
  }
];

export default timeline;
