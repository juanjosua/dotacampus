import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Starbreaker offlane",
    "goal": "Bully the enemy safe lane with Starbreaker and Luminosity, and buy Phase Boots (pros: about 9 minutes).",
    "loop": "Hit the enemy carry when they go for creeps, Starbreaker them when your support can follow, and heal with Luminosity.",
    "tips": [
      "Starbreaker spins your hammer and ends with a smash that stuns enemies in front of you.",
      "Luminosity heals you and allies near you after a few hits.",
      "Celestial Hammer throws your hammer and lets you fly back to it.",
      "A Magic Wand is common early (pros: about 5 minutes)."
    ],
    "avoid": "Throwing Celestial Hammer forward without a way back. It is your escape too.",
    "ahead": "Push their T1 with your support, then fly to other lanes with Solar Guardian at level 6.",
    "behind": "Stay near the wave for experience, heal with Luminosity, and wait for Solar Guardian."
  },
  {
    "title": "Solar Guardian and fights",
    "goal": "Use Solar Guardian to join fights anywhere on the map, and buy Harpoon (pros: about 23 minutes).",
    "loop": "Farm lanes, watch the map, and Solar Guardian into any fight where an ally is in trouble.",
    "tips": [
      "Solar Guardian lands next to an ally, heals your team, and stuns enemies where you land.",
      "Look at the minimap often so you see fights early.",
      "Harpoon pulls you to a target and keeps them close to you.",
      "Ward the jungle so you see their movement."
    ],
    "avoid": "Using Solar Guardian into a fight your team has already lost. You arrive only to die.",
    "ahead": "Take towers with your team after every won fight, and fly to fights on the other side of the map.",
    "behind": "Defend towers with Solar Guardian when they dive, so your team never fights alone."
  },
  {
    "title": "Black King Bar and Harpoon",
    "goal": "Buy Black King Bar (pros: about 24 minutes) and stay in fights long enough to smash their team.",
    "loop": "Harpoon onto their key hero, turn on Black King Bar, Starbreaker the group, and heal your team with Luminosity.",
    "tips": [
      "Black King Bar lets you finish Starbreaker without being stunned.",
      "Luminosity heals your whole team near you in fights.",
      "Ward around Roshan before your team goes there.",
      "Keep Solar Guardian for an ally caught far away."
    ],
    "avoid": "Using Solar Guardian at the start of a fight that has not started yet. Keep it for the save or the follow-up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, and Solar Guardian onto the ally they dive."
  },
  {
    "title": "Late game support carry",
    "goal": "Keep your team alive with Solar Guardian and Luminosity, and smash their team with Starbreaker in every big fight.",
    "loop": "Fight next to your team, Starbreaker the group, and fly with Solar Guardian to any ally who is caught.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Assault Cuirass and Heart of Tarrasque are common late items.",
      "Solar Guardian can save a carry caught far from your team.",
      "Starbreaker their group when they stand close together."
    ],
    "avoid": "Dying first before you use Solar Guardian. Your team needs the heal in the late fight.",
    "ahead": "End the game while their heroes are dead, with Solar Guardian ready for the next fight.",
    "behind": "Defend your base and fly to any ally who is caught outside with Solar Guardian."
  }
];

export default timeline;
