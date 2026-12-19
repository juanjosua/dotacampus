import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Lane with Fortune's End",
    "goal": "Help your carry win the lane with Fortune's End and Purifying Flames, and buy Arcane Boots (pros: about 12 minutes).",
    "loop": "Root the enemy laner with Fortune's End when your carry can hit, heal your carry with Purifying Flames, and pull the small camp.",
    "tips": [
      "Fortune's End roots enemies and removes buffs from them.",
      "Purifying Flames hurts a hero, then heals them over time.",
      "Fate's Edict disarms a hero and makes them take no magic damage.",
      "A Magic Wand is common early (pros: about 13 minutes)."
    ],
    "avoid": "Using Purifying Flames on your ally with no way to stop their damage. Flames hurts first, then heals.",
    "ahead": "Rotate to mid at level 6 and gank with Fortune's End while your carry farms the lane.",
    "behind": "Stay near your tower and save False Promise for the hero they dive."
  },
  {
    "title": "Save allies in fights",
    "goal": "Save your allies with False Promise and Fate's Edict in every fight.",
    "loop": "Stay behind your team, False Promise the ally they focus, and heal them with Purifying Flames while it is on.",
    "tips": [
      "False Promise delays all damage and heals on your ally until it ends.",
      "Fate's Edict an enemy carry to stop their hits.",
      "Ward their jungle before you gank so you can find a target.",
      "Fate's Edict your own ally to block a big magic burst."
    ],
    "avoid": "Standing in front of your team. Oracle dies fast and your team loses its saves.",
    "ahead": "Take towers with your team after every won fight, and keep your saves ready.",
    "behind": "Defend towers with your team and save the ally they dive with False Promise."
  },
  {
    "title": "Blink Dagger saves",
    "goal": "Buy Blink Dagger (pros: about 24 minutes) and reach the ally who needs False Promise in time.",
    "loop": "Wait behind your team, Blink to the ally they focus, False Promise them, and spam Purifying Flames on them.",
    "tips": [
      "Glimmer Cape and Force Staff are common items.",
      "Purifying Flames under False Promise is a huge heal.",
      "Ward around Roshan before your team goes there.",
      "Fortune's End roots heroes who try to run."
    ],
    "avoid": "Using False Promise too early. Wait until your ally is about to die.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and save the first ally they dive."
  },
  {
    "title": "Late game guardian",
    "goal": "Keep your carry alive in every big fight with False Promise and Fate's Edict.",
    "loop": "Stay behind your team, watch their carry, False Promise your carry when they are focused, and heal them with Flames.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Fate's Edict their carry to stop their hits.",
      "Shadow Blade or Octarine Core are common late items.",
      "Fortune's End their ramp when your team pushes."
    ],
    "avoid": "Dying first before you cast False Promise. Stay far behind your team.",
    "ahead": "End the game while their heroes are dead, with False Promise ready for your carry.",
    "behind": "Defend your base and save the ally they dive on the ramp."
  }
];

export default timeline;
