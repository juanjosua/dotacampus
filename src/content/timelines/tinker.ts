import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Laser in the mid lane",
    "goal": "Last hit and harass the enemy mid with Laser and Heat-Seeking Missile.",
    "loop": "Hit creeps, Laser the enemy mid when they try to hit you, and Missile them.",
    "tips": [
      "Laser blinds the target so they miss.",
      "Missiles hit the nearest heroes.",
      "Blink Dagger is the most common first item."
    ],
    "avoid": "Using all your mana on harass and having none left when they gank.",
    "ahead": "Kill the enemy mid and push the tower.",
    "behind": "Farm the wave near your tower and wait for Blink Dagger."
  },
  {
    "title": "Rearm and push",
    "goal": "Aghanim's Scepter is a common item for a stronger Laser.",
    "loop": "Teleport to lanes, clear waves with spells, Rearm, and do it again.",
    "tips": [
      "Keen Conveyance teleports you across the map.",
      "Defense Matrix shields an ally.",
      "Rearm resets your spells and items."
    ],
    "avoid": "Rearming where they can reach you. You cannot move while you Rearm.",
    "ahead": "Take towers while they chase you around the map.",
    "behind": "Defend towers with Missiles and Laser, then teleport away."
  },
  {
    "title": "Fights with Rearm",
    "goal": "Kaya and Sange and Black King Bar are common items.",
    "loop": "Blink in, cast everything, Rearm, cast again, and blink away.",
    "tips": [
      "Stay near trees.",
      "Defense Matrix your carry.",
      "Take Roshan with your team."
    ],
    "avoid": "Getting caught while you Rearm in the open.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with Missiles on the ramp."
  },
  {
    "title": "Late game caster",
    "goal": "Shiva's Guard and Scythe of Vyse are common late items.",
    "loop": "Cast, Rearm, and cast again in every fight.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings with spells.",
      "Avoid Spirit Breaker's Charge."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Missiles and Laser on the ramp."
  }
];

export default timeline;
