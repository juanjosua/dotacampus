import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Reflection lane and safe farm",
    "goal": "Farm the safe lane, win trades with Reflection, and get Power Treads (pros: about 6 minutes) and Falcon Blade (pros: about 8 minutes).",
    "loop": "Last hit, Reflection the enemy laners when they come to trade, and use Conjure Image to push the wave or farm the nearby camp.",
    "tips": [
      "Reflection slows the enemy and makes a copy of them that attacks them.",
      "Conjure Image makes an illusion of you that deals damage.",
      "Terrorblade has high armor, so right-click trades go his way.",
      "A Magic Wand is common early (pros: about 5 minutes)."
    ],
    "avoid": "Fighting long trades with a magic damage lane. Your health is low and your armor does not stop spells.",
    "ahead": "Push your wave with illusions and farm the nearby jungle camps between waves, so your farm keeps rising.",
    "behind": "Farm the wave under your tower with illusions and wait for Manta Style."
  },
  {
    "title": "Manta Style and fast farm",
    "goal": "Finish Manta Style (pros: about 16 minutes) and farm the whole map with illusions.",
    "loop": "Send illusions to farm lanes and camps, Metamorphosis to clear big camps, and push towers.",
    "tips": [
      "Manta Style gives you more illusions to farm with.",
      "Metamorphosis turns you into a demon with a long-range attack.",
      "Sunder swaps your health with an enemy or ally; use it when you are low.",
      "Ward your jungle so you see ganks."
    ],
    "avoid": "Farming alone with no vision. You have low health and die fast to magic damage.",
    "ahead": "Push towers with illusions and Metamorphosis when their heroes are elsewhere, because you take buildings very fast.",
    "behind": "Farm safe camps near your towers and wait for Eye of Skadi before you join big fights."
  },
  {
    "title": "Eye of Skadi and fights",
    "goal": "Buy Eye of Skadi (pros: about 27 minutes) and fight with Metamorphosis and a wall of illusions.",
    "loop": "Join fights with Metamorphosis on, send illusions at their supports, and Sunder their healthiest hero when you get low.",
    "tips": [
      "Eye of Skadi slows their heroes and gives you the health you lack.",
      "Sunder a high-health enemy when you are low, and you come back to life in the fight.",
      "Illusions near you in Metamorphosis also attack from range.",
      "Ward around Roshan before you fight there."
    ],
    "avoid": "Using Sunder too early. Wait until your health is low, or you give them your health instead.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis and your illusions.",
    "behind": "Farm safely and push far lanes with illusions, so their team must split to defend."
  },
  {
    "title": "Late game tower killer",
    "goal": "Take buildings with illusions and Metamorphosis and win fights with Butterfly (pros: about 33 minutes).",
    "loop": "Push towers fast with illusions and Metamorphosis, join fights next to your team, and Sunder when you are low.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Butterfly and Daedalus are common late items.",
      "Send illusions to push the lanes nobody defends.",
      "Sunder their carry when you are low and they are full."
    ],
    "avoid": "Fighting into heavy magic damage without Black King Bar. Your armor does not stop spells.",
    "ahead": "End the game while their heroes are dead; you can take a whole set of buildings in one push.",
    "behind": "Push far lanes with illusions to make them defend, and fight only when your Sunder is ready."
  }
];

export default timeline;
