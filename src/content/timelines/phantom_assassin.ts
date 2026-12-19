import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stifling Dagger lane",
    "goal": "Win the safe lane with Stifling Dagger and Phantom Strike, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, Dagger the creeps you miss, and Dagger the enemy laner when they walk up.",
    "tips": [
      "Stifling Dagger slows and hurts a unit from range.",
      "Phantom Strike jumps you to a unit and gives you attack speed.",
      "Blur makes you dodge many of their attacks.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Chasing heroes past the river early. Their support can stun you and turn the fight.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Phantom Strike.",
    "behind": "Farm the wave under your tower and Dagger the creeps you cannot reach."
  },
  {
    "title": "Battle Fury and fast farm",
    "goal": "Buy Battle Fury (pros: about 15 minutes) and farm lanes and camps fast.",
    "loop": "Farm lanes and camps with Battle Fury, Phantom Strike to camps, and join fights near you.",
    "tips": [
      "Coup de Grace gives you big critical hits.",
      "Battle Fury hits creeps around your target too.",
      "Ward their jungle before you gank so you can find a target.",
      "Phantom Strike to a creep or ally to escape."
    ],
    "avoid": "Fighting long before Battle Fury is done. You need farm more than kills now.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle.",
    "behind": "Farm safe camps near your towers with Battle Fury and wait for Desolator."
  },
  {
    "title": "Black King Bar and the backline",
    "goal": "Buy Desolator (pros: about 22 minutes) and Black King Bar (pros: about 25 minutes), and kill their supports.",
    "loop": "Wait for their stuns, Phantom Strike to their support, Black King Bar, and kill them with Coup de Grace.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Desolator lowers their armor so your crits hurt more.",
      "Ward around Roshan before your team goes there.",
      "Blur hides you on their minimap when no enemy is near."
    ],
    "avoid": "Going in before their stuns are used. Wait for them to land on someone else.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and kill the first hero who walks up."
  },
  {
    "title": "Kill fast late",
    "goal": "Kill heroes fast in big fights, and buy Abyssal Blade or Satanic, common late items.",
    "loop": "Wait for their stuns, Phantom Strike to their weakest hero, Black King Bar, and kill them before they react.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Monkey King Bar helps your hits land against evasion.",
      "Satanic heals you a lot when you hit.",
      "Kill their supports first; they hold the stuns."
    ],
    "avoid": "Dying first with Black King Bar unused. Turn it on before their stuns land.",
    "ahead": "End the game while their heroes are dead, with Phantom Strike to reach their buybacks.",
    "behind": "Defend your base and kill the first hero who walks up the ramp."
  }
];

export default timeline;
