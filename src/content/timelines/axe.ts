import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Battle Hunger and Counter Helix",
    "goal": "Win the offlane with Battle Hunger and Counter Helix, and deny the enemy carry farm.",
    "loop": "Battle Hunger the enemy carry so they must kill a creep or take damage. Walk into the wave; Counter Helix spins when creeps hit you.",
    "tips": [
      "Phase Boots (pros: about 7 minutes).",
      "Berserker's Call forces enemies near you to hit you.",
      "Pull the enemy wave into the jungle to farm it safely."
    ],
    "avoid": "Standing near the enemy tower without your support. You can be dived and killed.",
    "ahead": "Kill the enemy support with Call and Culling Blade.",
    "behind": "Farm the camps near your lane and take experience from the wave."
  },
  {
    "title": "Blink Dagger and the first call",
    "goal": "Blade Mail (pros: about 14 minutes) and Blink Dagger (about 15).",
    "loop": "Wait in fog, blink in when several enemies stand close, Berserker's Call, and Blade Mail.",
    "tips": [
      "Blade Mail returns damage to heroes who hit you.",
      "Culling Blade kills a low hero right away and makes your team faster.",
      "Tell your team before you blink so they can follow."
    ],
    "avoid": "Blinking onto one hero next to their whole team.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Blink for defending a tower."
  },
  {
    "title": "Black King Bar and big calls",
    "goal": "Black King Bar (pros: about 27 minutes) to blink in without being stopped.",
    "loop": "Wait for the enemy to group, Black King Bar, blink in, Call, and Culling Blade a low hero.",
    "tips": [
      "Aghanim's Shard (pros: about 25 minutes) gives more power.",
      "Culling Blade resets its cooldown when it kills.",
      "Lotus Orb (pros: about 31 minutes) reflects spells."
    ],
    "avoid": "Calling when your team is far away.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and call them on the ramp."
  },
  {
    "title": "Late game initiator",
    "goal": "Kaya and Sange or Heart of Tarrasque (pros: about 32-36 minutes) to survive calls.",
    "loop": "Hide near the fight, blink in on the biggest group, call, and let your team follow.",
    "tips": [
      "Keep buyback gold.",
      "Culling Blade the enemy carry when they are low."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and call them when they group on the ramp."
  }
];

export default timeline;
