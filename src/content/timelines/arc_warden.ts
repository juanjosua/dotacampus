import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Flux and Spark mid",
    "goal": "Last hit, harass with Flux and Spark Wraith, and stay safe.",
    "loop": "Hit creeps. Flux the enemy mid when they stand alone. Drop Spark Wraiths where they walk.",
    "tips": [
      "Hand of Midas is the most common first item.",
      "Magnetic Field protects you from attacks.",
      "Flux is stronger on heroes away from allies."
    ],
    "avoid": "Using all your mana on harass and having none left when they gank.",
    "ahead": "Push the tower with your wave and Spark Wraiths.",
    "behind": "Farm safely near your tower and buy Hand of Midas."
  },
  {
    "title": "Tempest Double farm",
    "goal": "Mjollnir and Power Treads are common items to farm and push faster.",
    "loop": "Use Tempest Double to farm and push two lanes at the same time.",
    "tips": [
      "The copy can use your items.",
      "Push lanes far apart.",
      "Use Hand of Midas on both copies."
    ],
    "avoid": "Losing your copy to ganks. Push only where you have vision.",
    "ahead": "Take towers with both copies while they defend one lane.",
    "behind": "Farm safely with both copies and avoid fights."
  },
  {
    "title": "Fights with two copies",
    "goal": "Blink Dagger and Manta Style are common items.",
    "loop": "Fight with both copies and cast items twice.",
    "tips": [
      "Magnetic Field your team.",
      "Drop Spark Wraiths on their path.",
      "Stand behind your team."
    ],
    "avoid": "Fighting alone. You are fragile without your team.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with Spark Wraiths on the ramp."
  },
  {
    "title": "Late game pusher",
    "goal": "Bloodthorn and Scythe of Vyse are common late items.",
    "loop": "Push lanes with both copies and join fights.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with both copies.",
      "Hex their carry with both copies."
    ],
    "avoid": "Getting caught alone in a side lane. Your copy cannot save you.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Magnetic Field and Spark Wraiths on the ramp."
  }
];

export default timeline;
