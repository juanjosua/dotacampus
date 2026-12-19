import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dragon Slave mid",
    "goal": "Last hit, push the wave with Dragon Slave, and hurt the enemy mid each time they walk up.",
    "loop": "Dragon Slave the wave and the hero behind it. Light Strike Array on a hero who stands still, then Dragon Slave them while they are stunned.",
    "tips": [
      "Fiery Soul makes you faster each time you cast a spell; cast often in fights.",
      "Laguna Blade at level 6 kills heroes who are low.",
      "Push the wave before you walk to the rune."
    ],
    "avoid": "Using all your mana on the wave. Keep enough for Light Strike Array when they gank you.",
    "ahead": "Rotate with your stun to a side lane and kill a hero with your combo.",
    "behind": "Push the wave with Dragon Slave from far away and farm near your tower."
  },
  {
    "title": "Burst and side lane kills",
    "goal": "Get your first big item and kill heroes in side lanes with your full combo.",
    "loop": "Farm a lane with Dragon Slave, then walk to a fight: Light Strike Array, Dragon Slave, and Laguna Blade the low hero.",
    "tips": [
      "Light Strike Array has a delay; cast it where the hero will be, or after a teammate stuns.",
      "Fiery Soul lets you hit fast after your spells; use right clicks too.",
      "Stand behind your team; you are fragile."
    ],
    "avoid": "Using Laguna Blade on a hero who will live. Wait until they are low enough.",
    "ahead": "Keep killing heroes with Laguna Blade and take towers with your team after.",
    "behind": "Farm safely and join fights only when your team is close enough to protect you."
  },
  {
    "title": "Team fight burst",
    "goal": "Items that keep you alive, such as Black King Bar or Eul's Scepter, so you can cast your full combo.",
    "loop": "Wait for the fight to start, stun the group with Light Strike Array, Dragon Slave them, and Laguna the hero who matters most.",
    "tips": [
      "Aghanim's Scepter makes Laguna Blade stronger in fights.",
      "Cast from the edge of the fight, not the middle.",
      "Save Laguna Blade for the hero who would run."
    ],
    "avoid": "Walking first into fog. Lina dies to one stun before she can cast.",
    "ahead": "Take Roshan with your team after a won fight and push high ground.",
    "behind": "Defend high ground; Light Strike Array on the ramp hits everyone who climbs it."
  },
  {
    "title": "Late game magic",
    "goal": "Stay alive long enough to cast your full combo in every fight.",
    "loop": "Walk behind your team, wait for their big spells, then cast all your spells and hit with Fiery Soul.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Black King Bar lets you cast and hit through stuns.",
      "Hit buildings after fights with Fiery Soul attack speed."
    ],
    "avoid": "Being caught alone in a side lane. Lina has no escape spell when they jump her.",
    "ahead": "End the game while their key heroes are dead, with Laguna Blade ready for buybacks.",
    "behind": "Defend your base and kill heroes who climb the ramp with Light Strike Array."
  }
];

export default timeline;
