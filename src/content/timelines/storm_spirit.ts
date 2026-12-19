import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Static Remnant and Overload mid",
    "goal": "Win the mid lane with Static Remnant and Overload, and buy Power Treads (pros: about 8 minutes).",
    "loop": "Last hit, Static Remnant when the enemy mid stands close, and hit them with Overload after every spell.",
    "tips": [
      "Static Remnant leaves a copy that explodes when enemies walk near.",
      "Overload makes your next attack hurt and slow enemies around the target.",
      "Electric Vortex pulls a hero toward you.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Ball Lightning far with low mana. It costs more mana the farther you go.",
    "ahead": "Gank a side lane with Ball Lightning and Vortex after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and save mana for Ball Lightning to escape."
  },
  {
    "title": "Witch Blade and ganks",
    "goal": "Buy Witch Blade, a common item here, and gank side lanes with Ball Lightning.",
    "loop": "Ball Lightning onto a hero, Electric Vortex them, hit them with Overload, and fly out.",
    "tips": [
      "Ball Lightning flies you to a spot and hurts enemies you pass.",
      "Short Ball Lightning jumps give you Overload hits.",
      "Ward their jungle before you gank so you can find a target.",
      "Keep enough mana to fly out after a gank."
    ],
    "avoid": "Ganking without enough mana to fly out. You get stuck and die.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk too far."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 24 minutes) and Kaya and Sange (pros: about 26 minutes), and jump on their backline.",
    "loop": "Wait for their stuns, Ball Lightning to their support, Vortex, and hit with Overload between short jumps.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Kill their supports first; they hold the stuns.",
      "Ward around Roshan before your team goes there.",
      "Ball Lightning out when the fight turns."
    ],
    "avoid": "Being the first hero in a fight. Wait for their stuns to be used.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and catch heroes who chase too far."
  },
  {
    "title": "Late game jumps",
    "goal": "Kill their supports in every big fight, and buy Parasma (pros: about 33 minutes) or Scythe of Vyse.",
    "loop": "Wait for their stuns, Ball Lightning to their weakest hero, Vortex, hit, and fly out.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Linken's Sphere stops spells that would catch you.",
      "Always keep enough mana to fly out of the fight.",
      "Fly to their supports first before they use their saves."
    ],
    "avoid": "Being caught with no mana. Ball Lightning needs mana to save you.",
    "ahead": "End the game while their heroes are dead, with Ball Lightning to reach the ones who buy back.",
    "behind": "Defend your base and catch the first hero who walks up the ramp alone."
  }
];

export default timeline;
