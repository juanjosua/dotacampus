import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Static Remnant and Overload mid",
    "goal": "Last hit, harass with Static Remnant and Overload, and keep your mana high.",
    "loop": "Static Remnant next to the enemy mid, then hit them with Overload. Ball Lightning at level 6 lets you jump to escape or gank.",
    "tips": [
      "Power Treads (pros: about 8 minutes).",
      "Electric Vortex pulls a hero to you; it is your setup for kills.",
      "Take the Arcane and Regeneration runes; mana is everything for Storm."
    ],
    "avoid": "Using Ball Lightning far when your mana is low. You can be stuck with no escape.",
    "ahead": "Ball Lightning to a side lane and kill a hero with Vortex and Overload.",
    "behind": "Farm the wave and the camps near mid, and save mana for escape."
  },
  {
    "title": "Witch Blade and ganks",
    "goal": "Witch Blade and Orchid Malevolence (pros: about 16-20 minutes).",
    "loop": "Farm lanes, then Ball Lightning onto a lone hero, Vortex them, Orchid and kill.",
    "tips": [
      "Ball Lightning costs more mana the farther you go; stay close.",
      "Orchid stops a hero from casting back at you.",
      "Kill supports first; they have the least health."
    ],
    "avoid": "Diving into a group with no mana to get out.",
    "ahead": "Keep ganking and take towers with your team.",
    "behind": "Farm safely and save mana for one good gank."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 24 minutes) so you can jump in without being stopped.",
    "loop": "Wait for the fight to start, Ball Lightning onto their backline, Black King Bar, Vortex and Overload.",
    "tips": [
      "Kaya and Sange (pros: about 26 minutes) adds health and mana.",
      "Jump in after their stuns are used.",
      "Static Remnant and Overload kill heroes fast."
    ],
    "avoid": "Jumping in first. Let your front line take the stuns.",
    "ahead": "Take Roshan with your team and push high ground.",
    "behind": "Defend high ground and catch heroes who climb alone."
  },
  {
    "title": "Late game jumps",
    "goal": "Parasma (pros: about 33 minutes) for more damage.",
    "loop": "Walk with your team, jump in after their spells, kill their weakest hero, and jump out.",
    "tips": [
      "Keep buyback gold.",
      "Linken's Sphere (pros: about 35 minutes) blocks a targeted stun on you."
    ],
    "avoid": "Running out of mana in the middle of a fight. You can no longer escape.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and jump on heroes who climb the ramp first."
  }
];

export default timeline;
