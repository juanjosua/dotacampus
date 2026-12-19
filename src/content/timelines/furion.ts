import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sprout and safe farm",
    "goal": "Last hit well, use Sprout to win trades, and reach your first items without dying.",
    "loop": "Hit creeps. Sprout an enemy who walks up so your support can hit them, or Sprout yourself when a gank comes so they cannot reach you.",
    "tips": [
      "Power Treads are the usual first boots in public games.",
      "Teleportation to another lane when yours is lost; a free lane gives more gold than a lost one.",
      "Nature's Call turns trees into treants; send them to a camp while you last hit."
    ],
    "avoid": "Teleporting to a lane you have no vision of. Their team may be waiting there for you.",
    "ahead": "Push the enemy tower with treants and the wave, then teleport back before they arrive.",
    "behind": "Farm the jungle with treants and teleport only to lanes where your team stands."
  },
  {
    "title": "Push lanes far apart",
    "goal": "Spirit Vessel or Mjollnir, so you push lanes and farm camps faster than anyone on the map.",
    "loop": "Push one lane with treants, then teleport to the lane farthest from the enemy and push again. Join a fight only when it comes to you.",
    "tips": [
      "Each lane you push makes one enemy walk to defend it.",
      "Curse of the Oldgrowth slows and burns the heroes your treants hit.",
      "Wrath of Nature reaches across the map; use it to finish low heroes your team is chasing."
    ],
    "avoid": "Pushing deep into their side with no wards. A smoke from fog kills you before you can teleport.",
    "ahead": "Take towers while they fight your team somewhere else, and keep the map wide for them.",
    "behind": "Push the waves near your towers with treants from far, and save Teleportation to join defence."
  },
  {
    "title": "Black King Bar and teleport fights",
    "goal": "Black King Bar, so you can fight after you teleport in behind them.",
    "loop": "Push the far lane. When your team starts a fight, teleport behind the enemy, Sprout the hero who runs, and hit.",
    "tips": [
      "Teleport to the back of the fight, where their supports stand.",
      "Wrath of Nature after their heroes are hurt, not before.",
      "Sprout a carry who tries to walk out of the fight."
    ],
    "avoid": "Teleporting into a fight your team has already lost. You only add one more death.",
    "ahead": "Take Roshan with your team, then push high ground while treants hit the towers.",
    "behind": "Defend towers with treants and Wrath of Nature, and keep pushing the lane farthest from them."
  },
  {
    "title": "Late game pressure",
    "goal": "Keep pushing lanes so they can never all stand together in one fight.",
    "loop": "Push one lane, teleport to the fight when it starts, then go back to the lane when it is over.",
    "tips": [
      "Keep buyback gold; one death late can cost the game.",
      "Treants take buildings fast; send them in with the wave.",
      "Sprout their carry to stop them escaping or reaching your team."
    ],
    "avoid": "Dying alone in a side lane right before the big fight. Push only when your team is not fighting.",
    "ahead": "End the game while their heroes are dead; treants and creeps take the last buildings fast.",
    "behind": "Defend your base with Sprout on the ramp, and push the lane farthest from them to make them leave."
  }
];

export default timeline;
