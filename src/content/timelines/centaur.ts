import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Double Edge offlane",
    "goal": "Take experience, hit the enemy support with Double Edge, and push the wave.",
    "loop": "Hit creeps, and Double Edge an enemy hero who stands close. Retaliate hurts anyone who hits you.",
    "tips": [
      "Helm of the Dominator (pros: about 8 minutes) for an extra creep to push.",
      "Double Edge costs your health; check before you use it.",
      "Hoof Stomp has a short delay; walk next to the hero first."
    ],
    "avoid": "Using Double Edge many times and leaving yourself too low to survive a gank.",
    "ahead": "Kill the enemy support with Stomp and Double Edge.",
    "behind": "Farm camps near your lane and stay alive."
  },
  {
    "title": "Blink Dagger and Hoof Stomp",
    "goal": "Blink Dagger and Heart of Tarrasque (pros: about 19-20 minutes).",
    "loop": "Hide near the fight, blink in, Hoof Stomp the group, and Double Edge the weakest hero.",
    "tips": [
      "Stampede helps your team reach fights or escape.",
      "Retaliate makes carries think twice before hitting you.",
      "Blink onto heroes who stand close together."
    ],
    "avoid": "Blinking onto one hero next to four. Stomp is best on many.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Defend towers and Stomp the heroes who dive."
  },
  {
    "title": "Leading every fight",
    "goal": "Items that keep you alive at the front, such as Shiva's Guard or Pipe of Insight.",
    "loop": "Walk in first, Stomp the group, and stay in the middle while your team kills.",
    "tips": [
      "Your health is big; enemies who hit you lose time.",
      "Stampede your team into the fight or out of it.",
      "Fight near Roshan."
    ],
    "avoid": "Stomping before your team is close. They must hit the stunned heroes.",
    "ahead": "Take Roshan with your team, then Stampede up the ramp to push high ground.",
    "behind": "Defend high ground and Stomp the group that climbs the narrow ramp."
  },
  {
    "title": "Late game tank",
    "goal": "Keep buyback and stand in front of your team.",
    "loop": "Walk in first, Stomp, take the hits, and Stampede your team to the next fight.",
    "tips": [
      "Stampede can save your team from a lost fight.",
      "Push buildings after fights.",
      "Retaliate grows with strength; strength items help."
    ],
    "avoid": "Being the only hero in the fight. Your team must follow.",
    "ahead": "End the game with Stampede into their base.",
    "behind": "Defend your base and Stomp them on the ramp."
  }
];

export default timeline;
