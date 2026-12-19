import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Steal stats in lane",
    "goal": "Farm the safe lane, steal agility with Essence Shift, and buy Power Treads (pros: about 7 minutes).",
    "loop": "Last hit, hit the enemy laner when they walk up to steal stats, and Dark Pact to remove their slows or stuns.",
    "tips": [
      "Essence Shift takes stats from the hero you hit and gives you agility.",
      "Dark Pact hurts enemies around you and removes most debuffs.",
      "Pounce leaps forward and leashes the first hero you hit.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Pouncing into their lane when their support is missing. Slark dies fast when stunned early.",
    "ahead": "Push your wave and farm the nearby camps, then look for kills with Pounce.",
    "behind": "Farm the wave under your tower and wait for Diffusal Blade before you fight."
  },
  {
    "title": "Diffusal Blade and pick offs",
    "goal": "Finish Diffusal Blade (pros: about 13 minutes) and kill heroes who walk alone.",
    "loop": "Farm lanes and camps, find a lone hero, Pounce them, and keep hitting until Essence Shift wins the fight.",
    "tips": [
      "Diffusal Blade burns mana and slows the hero you hit.",
      "Shadow Dance hides you and heals you fast.",
      "Ward their jungle before you gank so you can find a target.",
      "Dark Pact removes the slow that stops your chase."
    ],
    "avoid": "Fighting five heroes at once. Slark wins by killing one at a time.",
    "ahead": "Take towers with your team after every won fight, and keep picking off lone heroes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk too far."
  },
  {
    "title": "Aghanim's Scepter and fights",
    "goal": "Buy Aghanim's Scepter (pros: about 23 minutes) and Black King Bar (pros: about 29 minutes), and join fights late.",
    "loop": "Wait at the edge of the fight for their stuns, then Pounce in, steal stats, and Shadow Dance when you are low.",
    "tips": [
      "Join fights after their stuns are used.",
      "Shadow Dance heals you while they cannot see you.",
      "Ward around Roshan before your team goes there.",
      "Black King Bar stops their stuns while you hit."
    ],
    "avoid": "Being the first hero in a fight. Let their stuns land on someone else first.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and catch heroes who chase too far."
  },
  {
    "title": "Late game stat thief",
    "goal": "Win the late game by stealing stats in long fights, and buy Disperser (pros: about 38 minutes) or Eye of Skadi.",
    "loop": "Wait for their stuns, then jump on their weakest hero, steal stats, and keep fighting until you are much stronger.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Bloodthorn and Eye of Skadi are common late items.",
      "Kill their supports first in long fights.",
      "Shadow Dance lets you heal between fights."
    ],
    "avoid": "Being caught alone without Dark Pact ready. It is your answer to stuns.",
    "ahead": "End the game while their heroes are dead, and steal stats from the ones who buy back.",
    "behind": "Defend your base and catch the first hero who walks up the ramp alone."
  }
];

export default timeline;
