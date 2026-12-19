import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Nether Blast lane",
    "goal": "Win the lane with Nether Blast and Decrepify, and push the enemy tower when you get the chance.",
    "loop": "Nether Blast the enemy laners when they stand together, Decrepify an ally who is being hit, and push the wave when you can.",
    "tips": [
      "Arcane Boots are the most common first boots in public games.",
      "Nether Blast hurts heroes and also damages buildings.",
      "Decrepify makes a unit immune to physical attacks but weaker to magic.",
      "Decrepify on an enemy before Nether Blast makes it hurt more."
    ],
    "avoid": "Decrepifying yourself next to a magic damage hero. You take more magic damage while it lasts.",
    "ahead": "Push their T1 with Nether Blast and help your carry take it.",
    "behind": "Stay near your tower, save your carry with Decrepify, and pull the small camp."
  },
  {
    "title": "Nether Ward pushes",
    "goal": "Push towers with Nether Blast and use Nether Ward to punish heroes who cast spells, with Glimmer Cape or Aether Lens.",
    "loop": "Push lanes, drop Nether Ward near fights, Decrepify the enemy and Life Drain them while they cannot hit you.",
    "tips": [
      "Nether Ward damages enemies who cast spells near it.",
      "Life Drain heals you or an ally while it hurts the enemy.",
      "Glimmer Cape saves an ally from magic damage.",
      "Ward around Roshan before your team tries to take it."
    ],
    "avoid": "Life Draining in the open where they can stun you. The channel breaks.",
    "ahead": "Take towers with Nether Blast after every won fight; it hits buildings for big damage.",
    "behind": "Defend towers with Nether Ward near the building and Decrepify the hero who dives your team."
  },
  {
    "title": "Push and protect",
    "goal": "Keep pushing towers with Nether Blast and protect your cores with Decrepify, Glimmer Cape and Force Staff.",
    "loop": "Push the lanes nobody defends, drop Nether Ward where the fight will happen, and Decrepify the ally their carry jumps on.",
    "tips": [
      "Force Staff moves an ally out of danger or pushes you away from a jump.",
      "Place Nether Ward before the fight, so their spell casters pay for every spell.",
      "Decrepify an ally to stop physical damage, but not against heavy magic damage.",
      "Ward around Roshan before your team tries it."
    ],
    "avoid": "Decrepifying an ally when the enemy has big magic damage ready. It makes them take even more.",
    "ahead": "Take Roshan after a won fight and push high ground with Nether Blast on their towers.",
    "behind": "Fight only near your towers, where Nether Ward and Decrepify make their push costly."
  },
  {
    "title": "Late game ward",
    "goal": "Keep pushing buildings and keep your cores alive with Decrepify in every big fight.",
    "loop": "Drop Nether Ward next to the fight, Decrepify the ally their carry targets, and Life Drain whoever is hurt.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Aeon Disk are common late items.",
      "Nether Blast still takes buildings down fast in the late game.",
      "Decrepify their carry when they jump in, so they cannot hit anyone."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until their big spells are used.",
    "ahead": "End the game while their heroes are dead, with Nether Blast on every building.",
    "behind": "Defend your base with Nether Ward on the ramp and Decrepify the first hero who walks up."
  }
];

export default timeline;
