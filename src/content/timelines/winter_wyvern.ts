import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Arctic Burn and Splinter Blast lane",
    "goal": "Harass from far with Arctic Burn and Splinter Blast, and protect your carry with Cold Embrace.",
    "loop": "Arctic Burn gives you more range and burns the heroes you hit. Splinter Blast hits a unit and splinters to the heroes near it.",
    "tips": [
      "Boots of Speed (pros: about 7 minutes).",
      "Cold Embrace freezes an ally and heals them; attacks cannot hurt them while frozen.",
      "Winter's Curse at level 6 makes enemies attack their own ally."
    ],
    "avoid": "Cold Embrace on an ally who takes magic damage. It blocks attacks, not spells.",
    "ahead": "Walk to mid with Splinter Blast and Cold Embrace ready, and set up a kill.",
    "behind": "Stay near your tower, ward your side, and keep your carry farming with Cold Embrace ready."
  },
  {
    "title": "Winter's Curse fights",
    "goal": "Power Treads (pros: about 16 minutes) and Blink Dagger (about 23) to place Winter's Curse.",
    "loop": "Wait until the enemy group stands close, blink in, Winter's Curse the hero in the middle, and Splinter Blast the rest.",
    "tips": [
      "The cursed hero cannot be hurt by their own team, but everyone near them must attack them.",
      "Cold Embrace your carry the moment the enemy jumps on them.",
      "Ward the enemy jungle before your team moves in."
    ],
    "avoid": "Cursing a hero who stands alone. Winter's Curse is worth the most when many enemies stand near the target.",
    "ahead": "Take towers with your team; your range lets you hit towers from safety.",
    "behind": "Defend towers with your team and Curse the group that dives under your tower."
  },
  {
    "title": "Glimmer Cape and team fights",
    "goal": "Glimmer Cape (pros: about 29 minutes) so you survive long enough to cast Winter's Curse.",
    "loop": "Stand at the back with Arctic Burn ready, wait for the enemy to group, then blink in and Curse them.",
    "tips": [
      "Arctic Burn lets you fly over trees and away from danger.",
      "Ward around Roshan before your team starts it.",
      "Cold Embrace your carry, then Curse the heroes who came for them."
    ],
    "avoid": "Walking into fog alone to ward. You have no escape if Arctic Burn is used.",
    "ahead": "Take Roshan with your team after a won fight and push high ground.",
    "behind": "Defend high ground; heroes on the narrow ramp stand close enough for a big Curse."
  },
  {
    "title": "Late game saves and curses",
    "goal": "Buy Force Staff (pros: about 35 minutes) to save allies and yourself in big fights.",
    "loop": "Walk behind your team, Cold Embrace the ally they focus, and Curse their group when they commit.",
    "tips": [
      "Keep buyback gold; one death late can lose the game.",
      "Aeon Disk (pros: about 42 minutes) saves you when they jump on you first.",
      "Splinter Blast slows; use it on heroes who chase your carry."
    ],
    "avoid": "Dying before you cast Winter's Curse. Stay back until the enemy commits.",
    "ahead": "End the game while their heroes are dead, with Winter's Curse ready for their buybacks.",
    "behind": "Defend your base and Curse them when they group on the ramp."
  }
];

export default timeline;
