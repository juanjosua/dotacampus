import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spiders in the mid lane",
    "goal": "Last hit, make spiderlings from creeps, and push the enemy mid out of lane.",
    "loop": "Hit creeps with Spawn Spiderlings, send your spiders at the enemy mid, and Bola them when they walk close.",
    "tips": [
      "Power Treads are the most common first item.",
      "Spin Web gives free movement through trees.",
      "Spiders block the enemy creeps from your tower."
    ],
    "avoid": "Letting your spiders die to area spells. Keep them away from heroes who clear waves fast.",
    "ahead": "Push their tower with spiders and gank side lanes through your webs.",
    "behind": "Farm the jungle with spiders and stay inside your webs near your towers."
  },
  {
    "title": "Webs and pushes",
    "goal": "Push lanes and take towers while your spiders are stronger than their heroes.",
    "loop": "Place webs near towers, push with spiders, and leave through the trees when they come.",
    "tips": [
      "Spiders take towers fast.",
      "Webs give vision of trees near them.",
      "Insatiable Hunger lets you kill lone heroes."
    ],
    "avoid": "Fighting in open ground away from your webs. You are slow without them.",
    "ahead": "Take towers on every lane while they look for you.",
    "behind": "Farm safely inside webs and push only lanes where they are not."
  },
  {
    "title": "Manta and Black King Bar",
    "goal": "Manta Style and Black King Bar are common items to push and fight.",
    "loop": "Push with spiders, kill heroes who come alone, and keep webs on every lane.",
    "tips": [
      "Bloodthorn helps kill heroes.",
      "Bola the hero who runs.",
      "Take Roshan with spiders."
    ],
    "avoid": "Waiting for late game. Their area spells kill spiders easily later.",
    "ahead": "Take Roshan, then push high ground with spiders.",
    "behind": "Defend with spiders and push lanes far from their team."
  },
  {
    "title": "End the game early",
    "goal": "End the game before their heroes have items that kill spiders fast.",
    "loop": "Push with your team and spiders, and kill heroes who stand alone.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with spiders.",
      "Avoid heroes with big area spells."
    ],
    "avoid": "Fighting five heroes alone. Spiders do not beat area spells.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and push the lane farthest from them."
  }
];

export default timeline;
