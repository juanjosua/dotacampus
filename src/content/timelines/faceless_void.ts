import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Farm with Time Walk as your escape",
    "goal": "Last hit every creep you can and survive until Battle Fury.",
    "loop": "Hit creeps and back off when the enemy trades. Time Walk away if they jump on you; it undoes the damage you just took.",
    "tips": [
      "Power Treads (pros: about 7 minutes).",
      "Time Lock bashes; it helps you win short trades.",
      "Farm the camps near your lane when the wave is pushed."
    ],
    "avoid": "Using Time Walk to chase. Save it to escape until you have items.",
    "ahead": "Push your lane a bit and farm the enemy small camp.",
    "behind": "Farm the jungle near your tower until Battle Fury."
  },
  {
    "title": "Battle Fury and fast farm",
    "goal": "Battle Fury (pros: about 15 minutes), then clear waves and camps.",
    "loop": "Clear a wave, Time Walk to the next camp, and join fights near you with Chronosphere ready.",
    "tips": [
      "Chronosphere stops everyone inside but you; it is the strongest spell you have.",
      "Time Dilation makes enemy cooldowns slower and slows them.",
      "Manta Style is your next item."
    ],
    "avoid": "Using Chronosphere on one hero. It has a long cooldown.",
    "ahead": "Fight near towers and take them with your team.",
    "behind": "Farm safely and save Chronosphere for defending a tower."
  },
  {
    "title": "Chronosphere fights",
    "goal": "Manta Style and Black King Bar (pros: about 22-28 minutes).",
    "loop": "Wait for the enemy to group, then Black King Bar, Time Walk in, and Chronosphere their carry with two more heroes.",
    "tips": [
      "Do not catch your own team inside Chronosphere, unless they are ranged heroes who can hit inside it.",
      "Aghanim's Scepter (pros: about 30 minutes) gives you more control.",
      "Tell your team before you Chronosphere so they are ready."
    ],
    "avoid": "Chronosphere when your team is far. The enemy wakes up and you are alone.",
    "ahead": "Take Roshan and push high ground with the Aegis.",
    "behind": "Defend high ground; their heroes stand close on the ramp."
  },
  {
    "title": "End the game with one Chronosphere",
    "goal": "Butterfly (pros: about 41 minutes) so you survive long fights.",
    "loop": "Fight with your team, wait for their carry to show, and Chronosphere them where your team can hit.",
    "tips": [
      "Late, even one hero caught in Chronosphere can win the fight.",
      "Keep buyback gold.",
      "Fight near Roshan or their towers, where they must stand together."
    ],
    "avoid": "Walking alone in fog. If you die first, you lose your biggest spell.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend high ground and wait for them to climb into your Chronosphere."
  }
];

export default timeline;
