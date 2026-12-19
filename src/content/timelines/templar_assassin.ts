import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Refraction mid",
    "goal": "Last hit, win trades with Psi Blades, and take runes with traps.",
    "loop": "Hit creeps and the enemy mid behind them with Psi Blades. Refraction blocks their harass.",
    "tips": [
      "Power Treads and Falcon Blade are common first items.",
      "Psionic Trap shows enemies at runes.",
      "Meld lowers the target's armor."
    ],
    "avoid": "Losing Refraction to many small hits from creeps or harass.",
    "ahead": "Kill the enemy mid and take the tower with your wave.",
    "behind": "Farm the wave near your tower and keep traps at the runes."
  },
  {
    "title": "Desolator ganks",
    "goal": "Desolator is a common item to kill heroes and towers fast.",
    "loop": "Farm, then gank lone heroes with Meld and traps, and take towers after.",
    "tips": [
      "Refraction blocks a few hits of any size.",
      "Meld right before the first hit.",
      "Take towers fast with Desolator."
    ],
    "avoid": "Fighting heroes who break Refraction with many small hits.",
    "ahead": "Take towers on every lane after each kill.",
    "behind": "Farm safely and gank only heroes who walk alone."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar and Daedalus are common items for fights.",
    "loop": "Walk in with Refraction up, Meld, and kill one hero.",
    "tips": [
      "Traps slow heroes who run.",
      "Black King Bar stops stuns.",
      "Take Roshan with your team."
    ],
    "avoid": "Walking in first before your team. Their stuns land on you.",
    "ahead": "Take Roshan with your team, then push high ground.",
    "behind": "Defend high ground and kill heroes who climb first."
  },
  {
    "title": "End before late",
    "goal": "End the game before their carries outgrow you.",
    "loop": "Fight with your team and kill one hero at a time.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after every fight.",
      "Place traps for vision."
    ],
    "avoid": "Getting caught alone in a side lane before the big fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and kill heroes who climb the ramp first."
  }
];

export default timeline;
