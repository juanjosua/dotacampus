import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Plague Ward lane",
    "goal": "Harass with Plague Wards and Gale, and keep your carry safe.",
    "loop": "Drop Plague Wards where the enemy wants to stand, and Gale them when they come close.",
    "tips": [
      "Arcane Boots are the most common first boots.",
      "Poison Sting adds poison to attacks.",
      "Wards deny creeps too."
    ],
    "avoid": "Walking forward alone. You have little health and die to one gank.",
    "ahead": "Rotate to mid and help your mid with Gale.",
    "behind": "Stay near your tower, pull waves, and ward their path."
  },
  {
    "title": "Noxious Plague fights",
    "goal": "Noxious Plague at level 6 and Spirit Vessel, a common item.",
    "loop": "Join fights, Gale the group, and Noxious Plague the hero in the middle.",
    "tips": [
      "Plague spreads to enemies near the target.",
      "Spirit Vessel stops healing.",
      "Wards block their path."
    ],
    "avoid": "Casting Plague on a hero who stands alone.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers with Plague Wards on the path they take to dive."
  },
  {
    "title": "Save and poison",
    "goal": "Force Staff and Glimmer Cape are common items.",
    "loop": "Stay behind your team, poison their group, and save allies.",
    "tips": [
      "Glimmer Cape saves an ally.",
      "Ward before fights.",
      "Take Roshan with your team."
    ],
    "avoid": "Standing in front of your team. You have little health.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with wards and Plague on the ramp."
  },
  {
    "title": "Late game poison",
    "goal": "Aghanim's Scepter and Blink Dagger are common late items.",
    "loop": "Plague their group in every big fight and save allies.",
    "tips": [
      "Keep buyback gold if you can.",
      "Ward before fights.",
      "Lotus Orb is common."
    ],
    "avoid": "Dying first before you cast Plague. Stay behind your team until they group.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with wards and Plague on the ramp."
  }
];

export default timeline;
