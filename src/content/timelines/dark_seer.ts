import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Ion Shell lane",
    "goal": "Farm with Ion Shell, take experience, and stay safe with Surge.",
    "loop": "Ion Shell a creep in your wave; it burns the enemy creeps and heroes near it. Surge yourself to escape.",
    "tips": [
      "Helm of the Dominator (pros: about 8 minutes) gives you a big creep to Shell.",
      "Ion Shell lasts a long time; cast it before the wave meets.",
      "Normal Punch stuns harder the farther you walked first."
    ],
    "avoid": "Standing still in front of your creeps. Surge away when they come.",
    "ahead": "Push the tower with Shelled creeps while you stay out of their reach.",
    "behind": "Farm camps with Ion Shell and stay alive."
  },
  {
    "title": "Orchid and farm",
    "goal": "Orchid Malevolence (pros: about 16 minutes) and Shiva's Guard (about 20).",
    "loop": "Farm lanes and camps with Ion Shell, then join fights with Vacuum.",
    "tips": [
      "Surge your carry to help them escape or chase.",
      "Vacuum pulls heroes into your team.",
      "Wall of Replica copies every enemy who walks through it."
    ],
    "avoid": "Using Vacuum on one hero when several stand close.",
    "ahead": "Push lanes with Shelled creeps and join your team when they take a tower.",
    "behind": "Farm safely near your towers and save Vacuum for the heroes who dive them."
  },
  {
    "title": "Blink Dagger and Vacuum",
    "goal": "Blink Dagger (pros: about 22 minutes) and Black King Bar (about 27).",
    "loop": "Hide near the fight, blink in, Vacuum the group, and Wall of Replica through them.",
    "tips": [
      "Vacuum then Wall hits every pulled hero.",
      "Ion Shell your front line before the fight.",
      "Surge yourself out after the combo."
    ],
    "avoid": "Blinking in before your team is ready to follow.",
    "ahead": "Take Roshan with your team, then push high ground with Ion Shell on your creeps.",
    "behind": "Defend high ground with Vacuum on the ramp."
  },
  {
    "title": "Late game combo",
    "goal": "Keep your combo ready for every big fight.",
    "loop": "Walk with your team, wait, then blink, Vacuum and Wall of Replica.",
    "tips": [
      "Replicas fight for you; let them hit.",
      "Ion Shell your creeps before a push.",
      "Keep buyback gold."
    ],
    "avoid": "Casting the combo when the enemy is spread out.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Vacuum them on the ramp."
  }
];

export default timeline;
