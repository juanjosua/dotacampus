import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sprout and farm",
    "goal": "Last hit, trap enemies with Sprout, and stay alive.",
    "loop": "Hit creeps. Sprout an enemy who comes close so your support can hit them, or Sprout yourself to stop a gank.",
    "tips": [
      "Power Treads are the usual first boots.",
      "Teleportation to another lane when yours is lost.",
      "Nature's Call turns trees into treants; send them to farm a camp."
    ],
    "avoid": "Teleporting to a lane with no vision. They may be waiting.",
    "ahead": "Push the tower with treants.",
    "behind": "Farm the jungle with treants and teleport where it is safe."
  },
  {
    "title": "Push lanes far apart",
    "goal": "Spirit Vessel or Mjollnir to push and farm faster.",
    "loop": "Push a lane, then teleport to the farthest lane and push again. Join fights only when they come to you.",
    "tips": [
      "Your teleport forces them to split up.",
      "Curse of the Oldgrowth slows heroes your treants hit.",
      "Wrath of Nature hits enemies across the map; use it to finish low heroes."
    ],
    "avoid": "Pushing alone deep without vision.",
    "ahead": "Take towers while they fight your team.",
    "behind": "Farm safely and push with treants from far."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar so you can fight after you teleport in.",
    "loop": "Push the far lane, then teleport behind the enemy when your team starts a fight.",
    "tips": [
      "Sprout a hero who runs.",
      "Wrath of Nature after their heroes are low.",
      "Teleport behind them, not in front."
    ],
    "avoid": "Teleporting into a fight that is already lost.",
    "ahead": "Take Roshan and push high ground.",
    "behind": "Defend towers with treants and Wrath of Nature."
  },
  {
    "title": "Late game push",
    "goal": "Keep pushing lanes so they cannot all stand together.",
    "loop": "Push one lane, teleport to the fight, then back to the lane.",
    "tips": [
      "Keep buyback gold.",
      "Treants take buildings fast.",
      "Sprout the carry to stop them escaping."
    ],
    "avoid": "Dying alone in a side lane when your team needs you.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and push the farthest lane."
  }
];

export default timeline;
