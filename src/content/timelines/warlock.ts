import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shadow Word and Fatal Bonds lane",
    "goal": "Heal your carry with Shadow Word, harass the enemy, and win long trades.",
    "loop": "Shadow Word heals an ally over time or hurts an enemy. Fatal Bonds links enemies so damage on one hits all of them.",
    "tips": [
      "Arcane Boots gives your team mana (pros: about 15 minutes).",
      "Upheaval slows everyone in a big area while you channel it.",
      "Chaotic Offering at level 6 drops a golem that stuns."
    ],
    "avoid": "Standing in front of your creeps. Warlock is slow and has no escape.",
    "ahead": "Walk to mid with Fatal Bonds and Shadow Word, and set up a kill for your mid hero.",
    "behind": "Stay near your tower, ward your side, and keep your carry farming with Shadow Word heals."
  },
  {
    "title": "Golem fights",
    "goal": "Solar Crest (pros: about 25 minutes) to help your carry hit harder and live longer.",
    "loop": "Fatal Bonds the enemy group, drop Chaotic Offering in the middle of them, and Upheaval so they cannot run from the golem.",
    "tips": [
      "The golem stuns everyone where it lands and keeps fighting.",
      "Fatal Bonds before your team's big spells; every spell hits all linked heroes.",
      "Ward the enemy jungle so you know where they group."
    ],
    "avoid": "Dropping the golem where only one hero stands. It is your big fight spell.",
    "ahead": "Take towers with your team after won fights; the golem tanks the tower hits.",
    "behind": "Defend towers with Upheaval and the golem on the heroes who dive."
  },
  {
    "title": "Glimmer Cape and team fights",
    "goal": "Glimmer Cape (pros: about 27 minutes) and Force Staff (about 30) to stay alive.",
    "loop": "Stand behind your team, Bond the group when they show, drop the golem, and heal your front line with Shadow Word.",
    "tips": [
      "Upheaval is strongest in narrow places such as the ramp and jungle paths.",
      "Ward around Roshan before your team starts it.",
      "Force Staff an ally out of danger."
    ],
    "avoid": "Walking into fog alone to ward. One stun and your team loses its golem.",
    "ahead": "Take Roshan with your team after a won fight; the golem helps hit it.",
    "behind": "Defend high ground and drop the golem on the group that climbs the ramp."
  },
  {
    "title": "Late game support",
    "goal": "Buy Aghanim's Scepter (pros: about 38 minutes) for more golems in every big fight.",
    "loop": "Walk with your team, Bond the group, drop golems, and keep your cores healed with Shadow Word.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Vladmir's Offering (pros: about 35 minutes) makes your golems and team hit harder.",
      "Save Shadow Word for the ally the enemy focuses."
    ],
    "avoid": "Dropping your golems before the enemy commits. Wait until they run in.",
    "ahead": "End the game while their heroes are dead, with Chaotic Offering ready for their buybacks.",
    "behind": "Defend your base and drop the golem on them when they group on the ramp."
  }
];

export default timeline;
