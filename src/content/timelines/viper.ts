import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Poison Attack mid",
    "goal": "Win the mid lane with Poison Attack harass, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, Poison Attack the enemy mid whenever they walk up, and keep them away from creeps with Nethertoxin.",
    "tips": [
      "Poison Attack slows and hurts the hero you hit.",
      "Nethertoxin breaks passives and hurts enemies inside it.",
      "Corrosive Skin slows and poisons enemies who hit you.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Pushing the wave to their tower early. Viper is slow and easy to gank.",
    "ahead": "Gank a side lane with Viper Strike after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and harass with Poison Attack when they walk up."
  },
  {
    "title": "Aghanim's Scepter and tower push",
    "goal": "Buy Aghanim's Scepter (pros: about 20 minutes) and Hurricane Pike (pros: about 23 minutes), and push towers with your team.",
    "loop": "Push lanes with your team, hit heroes with Poison Attack, and Viper Strike the one who tries to run.",
    "tips": [
      "Viper Strike slows a hero a lot and hurts them over time.",
      "Hurricane Pike pushes jumpers away and lets you keep hitting.",
      "Ward their jungle before you gank so you can find a target.",
      "Corrosive Skin hurts and slows heroes who fight you."
    ],
    "avoid": "Chasing heroes alone into the fog. Viper is slow without items and easy to catch.",
    "ahead": "Take towers with your team after every won fight, and push the next lane before they can defend.",
    "behind": "Defend towers with your team and harass the divers with Poison Attack from range."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 31 minutes) and stay in long fights with Corrosive Skin.",
    "loop": "Stand near your team, Poison Attack their key hero, Nethertoxin their group, and Viper Strike the one who runs.",
    "tips": [
      "Black King Bar stops their stuns while you hit.",
      "Nethertoxin breaks their passives, such as evasion or spell shields.",
      "Ward around Roshan before your team goes there.",
      "Viper Strike their carry so they cannot run or chase."
    ],
    "avoid": "Fighting without Black King Bar against many stuns. Viper has no escape spell.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and poison the heroes who walk up first."
  },
  {
    "title": "Finish before the late game",
    "goal": "End the game before their late carries are done, and buy Mage Slayer or Eye of Skadi, common late items.",
    "loop": "Push lanes with your team, hit every hero with Poison Attack, and Viper Strike their carry in fights.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Viper is strongest before their late carries finish items.",
      "Push lanes before every fight so they must defend.",
      "Viper Strike the hero who tries to escape."
    ],
    "avoid": "Waiting too long to end. Their late carries grow past Viper's damage and win long fights.",
    "ahead": "End the game while their heroes are dead, and push every building you can reach.",
    "behind": "Defend your base and poison the first hero who walks up the ramp."
  }
];

export default timeline;
