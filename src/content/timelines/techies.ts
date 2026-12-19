import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Sticky Bomb and Reactive Tazer lane",
    "goal": "Harass with Sticky Bomb, silence with Blast Off!, and keep your carry safe.",
    "loop": "Sticky Bomb sticks to a hero, slows them, and explodes. Blast Off! jumps you onto heroes, hurts and silences them, but costs your own health.",
    "tips": [
      "Arcane Boots gives your team mana (pros: about 14 minutes).",
      "Reactive Tazer disarms heroes who hit you and makes you faster.",
      "Proximity Mines at level 6 explode when enemies walk near."
    ],
    "avoid": "Using Blast Off! at low health. It can leave you too low to escape.",
    "ahead": "Walk to mid and Blast Off! onto the enemy mid with your mid hero.",
    "behind": "Stay near your tower and plant Proximity Mines on the paths they use to dive."
  },
  {
    "title": "Mines and pick offs",
    "goal": "Mines in the places the enemy walks, such as jungle paths, runes and the ways to your towers.",
    "loop": "Plant Proximity Mines on paths, Sticky Bomb heroes who walk by, and Blast Off! onto heroes who are low from a mine.",
    "tips": [
      "Mines give vision; they work like wards.",
      "Move your mines often so the enemy cannot clear them easily.",
      "Ward the enemy jungle to see where they walk."
    ],
    "avoid": "Planting mines where enemies never walk. Watch their paths first, then mine them.",
    "ahead": "Mine their jungle and the paths to their towers while your team pushes.",
    "behind": "Mine around your towers so they cannot push without losing a lot of health."
  },
  {
    "title": "Fights and safe distance",
    "goal": "Solar Crest and Glimmer Cape (pros: about 25-27 minutes) to help your team and stay alive.",
    "loop": "Stand back, Sticky Bomb the group as they come, and Blast Off! in when their stuns are used.",
    "tips": [
      "Mines around Roshan stop the enemy from taking it.",
      "Ward around Roshan before your team starts it.",
      "Glimmer yourself when a hero jumps on you."
    ],
    "avoid": "Walking into fog alone to plant mines. One stun and you are dead.",
    "ahead": "Take Roshan with your team and mine the paths the enemy uses to come back.",
    "behind": "Defend high ground with mines on the ramp; they hurt everyone who climbs."
  },
  {
    "title": "Late game support",
    "goal": "Buy Force Staff (pros: about 34 minutes) to save allies and yourself in big fights.",
    "loop": "Keep mines on the paths around your team, Sticky Bomb the group in fights, and Force Staff your carry out of danger.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Octarine Core (pros: about 45 minutes) gives more mines and spells.",
      "Enemy heroes buy Sentry Wards to clear mines; replace them after."
    ],
    "avoid": "Dying first in a fight. Your spells matter most when you are alive at the end of the fight.",
    "ahead": "End the game while their heroes are dead, with mines on the paths they use to come back.",
    "behind": "Defend your base with Proximity Mines on every path that leads to your buildings."
  }
];

export default timeline;
