import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Illusion lane",
    "goal": "Farm the safe lane with Mirror Image illusions and keep yourself safe with Ensnare.",
    "loop": "Last hit, send illusions to push the wave or farm the nearby camp, and Ensnare the hero who tries to gank you.",
    "tips": [
      "Mirror Image makes illusions that farm and push for you.",
      "Ensnare roots a hero so they cannot move.",
      "Rip Tide lowers armor of every enemy near you and your illusions.",
      "Power Treads are the most common first boots in public games."
    ],
    "avoid": "Using Mirror Image to fight heroes early. The illusions die fast before you have items.",
    "ahead": "Push your wave with illusions and farm the nearby jungle camps between waves, so you are always earning gold.",
    "behind": "Farm the wave under your tower with illusions and wait for Manta Style."
  },
  {
    "title": "Manta Style and fast farm",
    "goal": "Finish Manta Style, the most common big item, and farm the whole map with illusions.",
    "loop": "Send illusions to farm lanes and camps, Rip Tide to clear waves, and push towers when you can.",
    "tips": [
      "Manta Style gives you two more illusions to farm and push with.",
      "Rip Tide clears waves and camps fast with many illusions.",
      "Song of the Siren puts all nearby enemies to sleep; use it to save your team.",
      "Ward your jungle so you see ganks."
    ],
    "avoid": "Farming without vision. Naga is weak when caught alone, and Song is your only escape.",
    "ahead": "Push towers with illusions when their heroes are elsewhere, and take their jungle camps while they defend.",
    "behind": "Farm safe camps near your towers, and use Song of the Siren to escape when they gank you."
  },
  {
    "title": "Song and fights",
    "goal": "Use Song of the Siren to start or save fights, and buy Heart of Tarrasque or Butterfly, common items here.",
    "loop": "Join fights with your illusions, Song when your team is in place, and Rip Tide the group as they wake up.",
    "tips": [
      "Song of the Siren puts every enemy near you to sleep for a few seconds.",
      "Rip Tide lowers armor of every enemy hit, for your whole team.",
      "Ward around Roshan before your team goes there.",
      "Ensnare the carry who tries to run away low."
    ],
    "avoid": "Casting Song when your team is already winning. Keep it to start a fight or to save your team.",
    "ahead": "Take Roshan after a won fight and push high ground with illusions on the buildings.",
    "behind": "Push far lanes with illusions so their team must split, and use Song to save your team when they are caught."
  },
  {
    "title": "Late game illusions",
    "goal": "Push buildings with illusions and win big fights with Eye of Skadi and Butterfly, common late items.",
    "loop": "Push the lanes they leave with illusions, join fights with your team, and keep Song ready to reset a bad fight.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Eye of Skadi makes your illusions slow every hero they hit.",
      "Song of the Siren can save your team from a lost fight.",
      "Send illusions to push a far lane before every fight."
    ],
    "avoid": "Fighting into heroes with big area damage. Your illusions die all at once.",
    "ahead": "End the game while their heroes are dead, with illusions on every building.",
    "behind": "Push far lanes with illusions to make them defend, and fight only when Song is ready."
  }
];

export default timeline;
