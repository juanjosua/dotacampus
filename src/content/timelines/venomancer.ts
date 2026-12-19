import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Plague Ward lane",
    "goal": "Win the lane with Plague Wards and Venomous Gale, and make every creep cost the enemy laners health.",
    "loop": "Drop Plague Wards near the enemy laners, Gale them when your carry can follow up, and deny creeps with your wards.",
    "tips": [
      "Arcane Boots are the most common first boots in public games.",
      "Plague Wards can last hit and deny creeps, and enemies lose gold for killing them.",
      "Venomous Gale slows heroes hard right after it hits, then the slow fades.",
      "Pull the small camp to keep the wave near your tower."
    ],
    "avoid": "Using all your mana on Wards early in the lane. Keep enough for Gale when the enemy dives your carry.",
    "ahead": "Rotate to mid at level 6 and gank with Gale and Noxious Plague.",
    "behind": "Stay near your tower, ward the lane, and keep your carry safe with Gale on the diver."
  },
  {
    "title": "Noxious Plague fights",
    "goal": "Use Noxious Plague at level 6 to hurt groups, and buy Spirit Vessel or Force Staff, common items on this hero.",
    "loop": "Group with your team, drop wards before fights, Gale the group, and Plague the hero who stands in the middle.",
    "tips": [
      "Noxious Plague hurts the target and spreads to enemies near them.",
      "Spirit Vessel stops enemy healing; great against regeneration heroes.",
      "Place wards in the jungle to see their movement.",
      "Force Staff saves an ally or yourself."
    ],
    "avoid": "Plaguing a hero who stands alone. Wait until they group so the damage spreads.",
    "ahead": "Help your team take towers, and drop Plague Wards near the tower so the enemy cannot defend it for free.",
    "behind": "Defend towers with Plague Wards on the ground where they must walk, and Gale them when they start hitting the tower."
  },
  {
    "title": "Save and poison",
    "goal": "Keep your cores alive with Solar Crest and Glimmer Cape, common items here, and Plague every grouped fight.",
    "loop": "Stay behind your team, Gale the group, Plague the middle hero, and save allies when they are jumped on.",
    "tips": [
      "Glimmer Cape saves an ally from magic damage.",
      "Solar Crest gives an ally armor and makes the enemy miss.",
      "Ward before Roshan and drop Plague Wards where they gather.",
      "Gale shows where they stand through trees."
    ],
    "avoid": "Standing in front of your team. You have low health and die fast to jumps.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Plague hurts them while they push."
  },
  {
    "title": "Late game poison",
    "goal": "Stay alive and land Noxious Plague in every big fight, with Aghanim's Scepter or Blink Dagger.",
    "loop": "Hide until they group, Plague their most important hero, and keep allies alive.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Lotus Orb and Pipe of Insight are common late items.",
      "Plague the hero in the middle of their group.",
      "Wards on their ramp give vision before you push."
    ],
    "avoid": "Dying first in a fight. Your Plague is the biggest part of your damage.",
    "ahead": "End the game while their heroes are dead, and put Plague Wards on their ramp so you see who defends.",
    "behind": "Defend your high ground with Plague Wards on the ramp and Noxious Plague on the first hero who walks up."
  }
];

export default timeline;
