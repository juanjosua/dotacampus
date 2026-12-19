import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Death Pulse mid",
    "goal": "Last hit with Death Pulse and heal yourself through trades.",
    "loop": "Death Pulse the wave and the enemy mid, and walk close so Heartstopper Aura drains them.",
    "tips": [
      "Arcane Boots are the most common first item.",
      "Death Pulse heals you too.",
      "Ghost Shroud stops physical hits."
    ],
    "avoid": "Using all your mana on the wave and having none left when they gank.",
    "ahead": "Push the tower and rotate to side lanes.",
    "behind": "Farm the wave near your tower with Death Pulse."
  },
  {
    "title": "Radiance and farm",
    "goal": "Radiance is a common item to farm and burn enemies near you.",
    "loop": "Farm lanes and camps with Radiance, and join fights where you can stand in the middle.",
    "tips": [
      "Radiance and Heartstopper both hurt enemies near you.",
      "Reaper's Scythe kills low heroes.",
      "Scythe stops their buyback for a while."
    ],
    "avoid": "Fighting heroes who stop your healing, such as Ancient Apparition, without a plan.",
    "ahead": "Take towers with your team while Radiance burns the defenders.",
    "behind": "Farm safely and fight near your towers, where Death Pulse keeps your team alive."
  },
  {
    "title": "Black King Bar fights",
    "goal": "Black King Bar is common so you can stay in the fight.",
    "loop": "Walk into the fight, Death Pulse often, Ghost Shroud when they hit you, and Scythe a low hero.",
    "tips": [
      "Stand in the middle of the fight.",
      "Scythe their carry when low.",
      "Heal your team with Pulse."
    ],
    "avoid": "Using Scythe on a hero with full health.",
    "ahead": "Take Roshan with your team, then push high ground with the Aegis.",
    "behind": "Defend high ground and heal your team with Death Pulse on the ramp."
  },
  {
    "title": "Late game healer",
    "goal": "Heart of Tarrasque and Shiva's Guard are common late items.",
    "loop": "Fight with your team, heal with Pulse, and Scythe low heroes.",
    "tips": [
      "Keep buyback gold for the last fights.",
      "Push buildings after fights.",
      "Avoid Ice Blast."
    ],
    "avoid": "Getting caught alone in a side lane before the fight.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base with Pulse on the ramp."
  }
];

export default timeline;
