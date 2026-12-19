import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Starbreaker offlane",
    "goal": "Win trades with Starbreaker and Celestial Hammer, and take experience.",
    "loop": "Starbreaker spins and smashes the enemy, then Celestial Hammer to hurt and slow them. Luminosity heals you with every few hits.",
    "tips": [
      "Phase Boots (pros: about 9 minutes).",
      "Celestial Hammer leaves a fire trail; you can fly back to it.",
      "Solar Guardian at level 6 lets you fly to any ally on the map."
    ],
    "avoid": "Using Starbreaker when the enemy is out of range.",
    "ahead": "Kill the enemy support and push the lane.",
    "behind": "Farm the camps near your lane."
  },
  {
    "title": "Solar Guardian and fights",
    "goal": "Orchid Malevolence (pros: about 16 minutes) to silence a key hero.",
    "loop": "Farm, then use Solar Guardian to fly to any ally in a fight; it stuns and heals.",
    "tips": [
      "Solar Guardian lands where your ally is.",
      "Orchid silences a hero who would cast on you.",
      "Starbreaker stuns heroes in the middle."
    ],
    "avoid": "Flying to an ally who is already dead.",
    "ahead": "Take towers with your team while the enemy is weaker than you.",
    "behind": "Farm safely and save Solar Guardian for a fight."
  },
  {
    "title": "Black King Bar and Harpoon",
    "goal": "Harpoon and Black King Bar (pros: about 23-24 minutes) to stick to a hero.",
    "loop": "Solar Guardian into the fight, Black King Bar, Starbreaker the group, and Harpoon a hero who runs.",
    "tips": [
      "Harpoon pulls you to a hero.",
      "Black King Bar keeps you hitting.",
      "Heal your team with Solar Guardian."
    ],
    "avoid": "Flying into a fight before your team.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and fly to allies in danger."
  },
  {
    "title": "Late game support carry",
    "goal": "Heart of Tarrasque or Assault Cuirass (pros: about 33-35 minutes).",
    "loop": "Push a lane while your team holds the middle, fly to the fight with Solar Guardian when it starts, and Starbreaker the group.",
    "tips": [
      "Keep buyback gold.",
      "Satanic (pros: about 41 minutes) lets you heal back."
    ],
    "avoid": "Casting Solar Guardian after the fight is lost. Fly in early, while your allies are still alive to fight with you.",
    "ahead": "End the game while their heroes are dead; fly to the lane your team is pushing.",
    "behind": "Defend your base and fly to the ally they catch; the stun and heal can turn a lost fight."
  }
];

export default timeline;
