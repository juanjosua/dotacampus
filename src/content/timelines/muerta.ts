import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Dead Shot lane",
    "goal": "Last hit, harass with Dead Shot, and stay safe.",
    "loop": "Hit creeps. Dead Shot a tree or creep so it bounces into the enemy.",
    "tips": [
      "Power Treads and Falcon Blade are common first items.",
      "Dead Shot makes enemies run in fear.",
      "Gunslinger sometimes fires a second shot."
    ],
    "avoid": "Using all your mana on harass and having none for Dead Shot when they gank.",
    "ahead": "Push the lane and kill the enemy support with Dead Shot and right clicks.",
    "behind": "Farm safely near your tower and wait for your first big item."
  },
  {
    "title": "Mjollnir farm",
    "goal": "Mjollnir, a common mid game item, to farm fast.",
    "loop": "Farm lanes and camps, and join fights with The Calling.",
    "tips": [
      "The Calling silences enemies in the area.",
      "Pierce the Veil makes your hits magic.",
      "Fight near trees."
    ],
    "avoid": "Fighting heroes with magic damage while Pierce the Veil is on.",
    "ahead": "Take towers with your team while you keep farming between fights.",
    "behind": "Farm safely and join only the fights near your towers."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar, a common item, so you can keep shooting through their stuns.",
    "loop": "The Calling, Dead Shot, Pierce the Veil, and shoot their carry.",
    "tips": [
      "Pierce the Veil stops physical damage.",
      "Stand behind your team.",
      "Take Roshan with your team."
    ],
    "avoid": "Using Pierce the Veil when their damage is magic. It only stops physical hits.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground with The Calling on the ramp."
  },
  {
    "title": "Late game shooter",
    "goal": "Keep Pierce the Veil for the big fight.",
    "loop": "Fight with your team and shoot their carry.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Dead Shot off trees."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight starts.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with The Calling on the ramp."
  }
];

export default timeline;
