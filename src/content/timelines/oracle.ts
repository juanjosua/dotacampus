import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lane with Fortune's End",
    "goal": "Keep your carry alive in lane and harass with Fortune's End and Purifying Flames.",
    "loop": "Heal your carry with Purifying Flames when they lose health, and root enemies with Fortune's End when they walk close.",
    "tips": [
      "Purifying Flames hurts first and heals over time; use it on allies only when they are safe.",
      "Fortune's End removes buffs, such as healing salves.",
      "Fate's Edict saves an ally from magic damage."
    ],
    "avoid": "Using Purifying Flames on an ally who is still being hit. The first hurt can kill them.",
    "ahead": "Rotate to mid with Fortune's End when your carry no longer needs you in lane.",
    "behind": "Keep your carry alive with heals and let them farm near the tower."
  },
  {
    "title": "Save allies in fights",
    "goal": "Arcane Boots (pros: about 12 minutes) and False Promise to save your cores.",
    "loop": "Stand behind your team and keep False Promise for the ally they jump on.",
    "tips": [
      "False Promise delays damage; heal during it.",
      "Holy Locket (pros: about 18 minutes) makes heals bigger.",
      "Fortune's End removes buffs from their carry."
    ],
    "avoid": "Standing in front of your team. You are the first hero they want to kill.",
    "ahead": "Take towers with your team while your heals keep everyone healthy.",
    "behind": "Defend towers and save your carry with False Promise when they dive."
  },
  {
    "title": "Blink Dagger saves",
    "goal": "Blink Dagger (pros: about 24 minutes) to reach the ally who needs saving.",
    "loop": "Wait for their dive, blink close, False Promise, and heal inside it.",
    "tips": [
      "Fate's Edict makes an ally immune to magic.",
      "Force Staff and Glimmer Cape are common next items.",
      "Stay out of sight before the fight."
    ],
    "avoid": "Using False Promise on an ally who is not about to die.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and save the ally they dive on the ramp."
  },
  {
    "title": "Late game guardian",
    "goal": "Keep False Promise and Blink ready for the big fight.",
    "loop": "Stay behind your carry and save them each fight.",
    "tips": [
      "Keep buyback gold if you can.",
      "Fortune's End roots enemies who chase.",
      "Heal allies after every fight."
    ],
    "avoid": "Dying first in the fight. Without you, your carry dies next.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and save your carry with False Promise."
  }
];

export default timeline;
