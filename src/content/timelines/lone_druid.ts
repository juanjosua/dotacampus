import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Bear in lane",
    "goal": "Last hit with you and the bear, and win trades with two units at once.",
    "loop": "You and the bear both last hit. Send the bear at the enemy laner when they come close to your wave.",
    "tips": [
      "Power Treads is your first big item (pros: about 6 minutes).",
      "Spirit Link shares lifesteal between you and the bear.",
      "The bear cannot attack if it goes too far from you."
    ],
    "avoid": "Letting the bear die. You lose health when it dies, and the enemy then wins the lane.",
    "ahead": "Push the tower with the bear while you last hit the wave behind it.",
    "behind": "Farm the jungle with the bear and come back when you have more items."
  },
  {
    "title": "Mjollnir and pushes",
    "goal": "Mjollnir (pros: about 16 minutes) on the bear to farm and push fast.",
    "loop": "Farm fast with the bear and push towers while the enemy is busy somewhere else.",
    "tips": [
      "Entangle roots enemies who are hit many times.",
      "Savage Roar makes enemies near you run away.",
      "Take towers early; this is when Lone Druid is strongest."
    ],
    "avoid": "Pushing deep with no vision. They can catch you and the bear together.",
    "ahead": "Take towers and Roshan with your team while the bear is the strongest unit on the map.",
    "behind": "Farm safely and defend towers with the bear in front of you, not behind."
  },
  {
    "title": "Aghanim's Scepter fights",
    "goal": "Aghanim's Scepter (pros: about 22 minutes) and Black King Bar (about 28).",
    "loop": "Send the bear onto their weakest core, and keep you and the bear hitting.",
    "tips": [
      "True Form makes you tough enough to fight next to the bear.",
      "Savage Roar makes enemies run off your carry.",
      "Keep the bear near you so it can attack."
    ],
    "avoid": "Fighting where they can burst the bear in seconds. Keep it near you and your team.",
    "ahead": "Take Roshan with your team, then push high ground with the bear in front.",
    "behind": "Defend high ground with the bear and Savage Roar the heroes who climb the ramp."
  },
  {
    "title": "End before late",
    "goal": "End the game before their late carries outgrow you and the bear.",
    "loop": "Push with the bear and your team, and take every building you can.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings right after every won fight.",
      "The bear takes buildings fast; send it to towers."
    ],
    "avoid": "Waiting too long. Lone Druid is strongest in the middle of the game.",
    "ahead": "End the game while their heroes are dead, with the bear on their buildings.",
    "behind": "Defend your base and wait for one good fight before you push out."
  }
];

export default timeline;
