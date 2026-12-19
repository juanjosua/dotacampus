import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Mist Coil offlane",
    "goal": "Survive a hard lane, take experience, and harass with Mist Coil.",
    "loop": "Mist Coil the enemy hero to hurt them, or your ally to heal them. Aphotic Shield removes stuns and blocks damage on you or an ally.",
    "tips": [
      "Phase Boots (pros: about 8 minutes).",
      "Curse of Avernus slows heroes you hit again and again.",
      "Borrowed Time at level 6 turns damage into healing."
    ],
    "avoid": "Using Mist Coil on creeps. It costs your own health.",
    "ahead": "Push the lane and kill the enemy support with Curse of Avernus.",
    "behind": "Farm the camps near your lane and stay alive with Aphotic Shield."
  },
  {
    "title": "Aghanim's Scepter and team saves",
    "goal": "Aghanim's Scepter (pros: about 18 minutes) for a stronger Borrowed Time.",
    "loop": "Walk in front of your team, Aphotic Shield the ally who gets stunned, and hit the enemy who chases.",
    "tips": [
      "Aphotic Shield removes most stuns and slows from an ally.",
      "Borrowed Time is a passive; it turns on when you are low.",
      "Curse of Avernus slows heroes who run."
    ],
    "avoid": "Saving Aphotic Shield too long. Use it as soon as an ally is stunned.",
    "ahead": "Take towers with your team and keep everyone alive.",
    "behind": "Defend towers and save allies who get caught."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Blink Dagger (pros: about 26 minutes) and Vladmir's Offering (about 25).",
    "loop": "Blink in, Mist Coil an ally, Aphotic Shield the stunned hero, and hit with Curse of Avernus.",
    "tips": [
      "Vladmir's Offering heals your team when they hit.",
      "Borrowed Time makes you very hard to kill.",
      "Blink to an ally who is caught."
    ],
    "avoid": "Using Borrowed Time too early. Let them hit you first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and save your carry."
  },
  {
    "title": "Late game protector",
    "goal": "Octarine Core (pros: about 36 minutes) for more shields and coils.",
    "loop": "Stay with your carry, shield them when they are stunned, and hit the enemy who jumps on them.",
    "tips": [
      "Keep buyback gold.",
      "Mist Coil yourself or an ally when low."
    ],
    "avoid": "Leaving your carry alone. Your shield is their best item.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and keep your carry alive."
  }
];

export default timeline;
