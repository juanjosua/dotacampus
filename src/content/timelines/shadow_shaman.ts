import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shackles and Hex",
    "goal": "Help your carry win the lane with Ether Shock, Hex and Shackles, and set up kills whenever the enemy laners walk up.",
    "loop": "Harass with Ether Shock when it hits both laners, Hex the hero who comes for your carry, and Shackle them while your carry hits.",
    "tips": [
      "Tranquil Boots are the most common first boots in public games.",
      "Hex turns a hero into a critter that cannot cast or attack.",
      "Shackles holds the target and hurts them, but you must keep channelling.",
      "Ether Shock hits many units in a cone, so aim it where both laners stand."
    ],
    "avoid": "Channelling Shackles when another enemy can stun you. The channel breaks and the target walks free.",
    "ahead": "Rotate to mid at level 6 with Mass Serpent Ward and kill their mid with Hex and Shackles.",
    "behind": "Stay near your tower, pull the small camp, and keep Hex for the hero who dives your carry."
  },
  {
    "title": "Ward ganks",
    "goal": "Gank with Hex, Shackles and Mass Serpent Ward, and buy Blink Dagger, the most common first big item.",
    "loop": "Smoke into a lane with your mid, Hex the target, Shackle them, and drop wards around them so they cannot walk out.",
    "tips": [
      "Serpent Wards block the way out when you drop them around a hero.",
      "Wards also hit towers hard, so use them to take buildings.",
      "Hex first, then Shackles, so they cannot break your channel.",
      "Ward the river and their jungle before you gank."
    ],
    "avoid": "Using Hex and Shackles on a hero your team cannot kill in time. You will have no disables left when they answer.",
    "ahead": "Take towers with Serpent Wards after every won fight; they melt buildings fast.",
    "behind": "Defend towers with Hex on the first diver and place wards where they must stand to hit the tower."
  },
  {
    "title": "Blink and disable",
    "goal": "Blink onto their most important hero and keep them out of the fight, and buy Aether Lens or Glimmer Cape, common items here.",
    "loop": "Hide near the fight, blink in when your team is ready, Hex their carry, Shackle them, and drop wards on the group.",
    "tips": [
      "Aether Lens adds cast range so you can Hex from outside their reach.",
      "Glimmer Cape saves an ally or yourself from magic damage.",
      "Force Staff moves you or an ally out of danger.",
      "Ward before Roshan and take it with Serpent Wards on the pit."
    ],
    "avoid": "Blinking in before your team. You are the easiest hero on your team to kill.",
    "ahead": "Take Roshan after a won fight and push high ground with Serpent Wards on their towers.",
    "behind": "Fight only near your towers and Hex the first hero who comes up the ramp."
  },
  {
    "title": "Late game disables",
    "goal": "Keep Hex and Shackles for their carry in every big fight and stay alive until the fight starts.",
    "loop": "Stand behind your team, wait for their carry to show, Hex and Shackle them, and drop wards where their team gathers.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Black King Bar and Refresher Orb are common late items.",
      "Refresher gives you a second Hex, Shackles and set of wards.",
      "Hex their carry when their Black King Bar has ended."
    ],
    "avoid": "Using your disables on the wrong hero. Their carry is the one that wins the fight.",
    "ahead": "End the game with Serpent Wards on their buildings while their heroes are dead.",
    "behind": "Defend your base with wards on the ramp and Hex the first hero who walks up."
  }
];

export default timeline;
