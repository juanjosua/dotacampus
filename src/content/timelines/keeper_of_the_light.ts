import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Illuminate and Chakra Magic lane",
    "goal": "Help your lane with Illuminate harass and mana from Chakra Magic, and buy Tranquil Boots (pros: about 7 minutes).",
    "loop": "Illuminate the enemy laners from a safe spot, give your carry mana with Chakra Magic, and pull the camp when the wave pushes.",
    "tips": [
      "Illuminate deals more damage the longer you charge it.",
      "Chakra Magic gives mana to an ally and lowers their cooldowns.",
      "Blinding Light knocks enemies back and makes them miss attacks.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Charging Illuminate where the enemy can walk up and hit you. You cannot move while charging.",
    "ahead": "Rotate to other lanes with Illuminate, and push their T1 with your carry.",
    "behind": "Stay near your tower, give mana to your carry, and Blinding Light the hero who dives them."
  },
  {
    "title": "Spirit Form and pushes",
    "goal": "Use Spirit Form at level 6 to cast while moving, and push lanes with Illuminate.",
    "loop": "Push waves with Illuminate, join fights with Blinding Light, and Recall an ally to the fight when needed.",
    "tips": [
      "Spirit Form lets you charge Illuminate while you move.",
      "Recall teleports an ally to you after a short delay.",
      "Solar Bind slows and lowers the target's magic resistance.",
      "Ward the jungle so you push safely."
    ],
    "avoid": "Pushing alone deep in their side. Keeper has low health and dies fast.",
    "ahead": "Take towers with Illuminate pushing waves, and help your team take their jungle.",
    "behind": "Push waves from far away to slow their pressure, and Recall allies to defend."
  },
  {
    "title": "Team fights and saves",
    "goal": "Save allies with Force Staff (pros: about 21 minutes) and Blinding Light, and keep your team full of mana.",
    "loop": "Stand behind your team, Blinding Light the hero who jumps on your carry, and Illuminate the group.",
    "tips": [
      "Blinding Light pushes enemies away from your ally.",
      "Force Staff saves an ally or yourself.",
      "Give Chakra Magic to your carry before fights so their spells are ready.",
      "Ward before Roshan and fight in narrow places."
    ],
    "avoid": "Standing in front of your team. You are the first hero they kill.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Illuminate hits heroes who push too far."
  },
  {
    "title": "Late game support",
    "goal": "Keep your team alive and full of mana with Glimmer Cape (pros: about 31 minutes) and your saves.",
    "loop": "Stay behind your team, save allies with Blinding Light and Force Staff, and Illuminate groups.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Scythe of Vyse are common late items.",
      "Recall your carry to a fight they are missing.",
      "Glimmer Cape saves an ally from magic damage."
    ],
    "avoid": "Dying first before you use your saves. Your team needs you alive.",
    "ahead": "End the game while their heroes are dead, with Illuminate on their creeps and buildings.",
    "behind": "Defend your base with Illuminate on the ramp and save allies who are caught."
  }
];

export default timeline;
