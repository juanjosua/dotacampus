import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shadowraze mid",
    "goal": "Last hit, collect souls with Necromastery, and win the mid lane with Shadowraze.",
    "loop": "Last hit to get souls. Shadowraze the enemy when they stand at one of your three raze distances.",
    "tips": [
      "Bottle and Power Treads (pros: about 2-7 minutes).",
      "Each soul gives more damage; dying loses some souls.",
      "Raze the wave to push it and take the rune."
    ],
    "avoid": "Using razes and missing. You have no mana left and the enemy wins.",
    "ahead": "Take their tower and rotate to a side lane with your razes for a kill.",
    "behind": "Farm the wave and the camps near mid, and keep your souls by not dying."
  },
  {
    "title": "Yasha and Kaya and fast farm",
    "goal": "Yasha and Kaya (pros: about 15 minutes), then Blink Dagger (about 17) for Requiem of Souls.",
    "loop": "Raze waves and camps to farm fast, keep your souls by not dying, and join fights where you can Requiem three or more heroes.",
    "tips": [
      "Requiem of Souls fears and hurts everyone near you; it hurts most at close range.",
      "Presence of the Dark Lord lowers the armor of enemies near you, so you and your team hit harder.",
      "Eul's Scepter (pros: about 14 minutes) lets you lift yourself and cast Requiem as you land."
    ],
    "avoid": "Casting Requiem when the enemy is spread out. It is your big fight spell; save it.",
    "ahead": "Take towers with your team; razes and your souls make you hit buildings hard.",
    "behind": "Farm the safe lanes and camps and only fight near your towers until Blink Dagger."
  },
  {
    "title": "Black King Bar and Requiem",
    "goal": "Black King Bar (pros: about 26 minutes) so stuns cannot stop Requiem of Souls.",
    "loop": "Wait in fog, blink into the group, Black King Bar, Requiem of Souls, then raze the heroes who stay close.",
    "tips": [
      "Aghanim's Scepter (pros: about 29 minutes) makes Requiem stronger in fights.",
      "Requiem is a short cast; Black King Bar first so it cannot be stopped.",
      "Raze a hero three times in a row for big damage."
    ],
    "avoid": "Blinking in before your team. You are fragile and their stuns land first.",
    "ahead": "Take Roshan with your team, then push high ground behind your creeps.",
    "behind": "Defend high ground; Requiem of Souls on the ramp hits everyone who climbs it."
  },
  {
    "title": "Late game damage",
    "goal": "Scythe of Vyse or Abyssal Blade (pros: about 37 minutes) to stop their most dangerous hero.",
    "loop": "Walk with your team, wait for the fight, and Requiem their group, then raze and hit the lowest heroes.",
    "tips": [
      "Keep buyback gold; souls are lost when you die.",
      "Boots of Travel (pros: about 23 minutes) let you push one lane and join the next fight.",
      "Push buildings after fights with your high damage."
    ],
    "avoid": "Dying first in a fight. You lose souls and your team loses its damage.",
    "ahead": "End the game while their heroes are dead, and raze their creeps on high ground.",
    "behind": "Defend your base and Requiem them when they group on the ramp."
  }
];

export default timeline;
