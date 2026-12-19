import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Steal stats in lane",
    "goal": "Last hit, and hit enemy laners to steal their stats with Essence Shift.",
    "loop": "Pounce onto a hero who walks up, hit them while they are leashed, and Dark Pact to remove slows and stuns.",
    "tips": [
      "Power Treads (pros: about 7 minutes).",
      "Saltwater Shiv slows the hero you hit and helps you catch them.",
      "Dark Pact removes most debuffs; time it before the stun lands."
    ],
    "avoid": "Pouncing in when you cannot kill and they have stuns ready.",
    "ahead": "Gank mid or the other side lane with Pounce.",
    "behind": "Farm the jungle near your tower and wait for Diffusal Blade."
  },
  {
    "title": "Diffusal Blade and pick offs",
    "goal": "Diffusal Blade (pros: about 13 minutes) to burn mana and slow.",
    "loop": "Farm lanes and camps, and kill heroes who stand alone with Pounce and Diffusal Blade.",
    "tips": [
      "Shadow Dance makes you invisible and heals you fast.",
      "Fight in the fog where they have no vision.",
      "Steal stats in every fight; you get stronger each one."
    ],
    "avoid": "Fighting in the open against heroes with Dust or true sight.",
    "ahead": "Keep killing supports and take towers.",
    "behind": "Farm and pick off only lone heroes near your side."
  },
  {
    "title": "Aghanim's Scepter and fights",
    "goal": "Aghanim's Scepter and Black King Bar (pros: about 23-29 minutes).",
    "loop": "Wait in fog, Pounce onto a support when the fight starts, kill them, and Shadow Dance to heal.",
    "tips": [
      "Shadow Dance in the middle of a fight lets you heal and keep hitting.",
      "Black King Bar stops stuns that would kill you.",
      "Hit the hero your team is already attacking."
    ],
    "avoid": "Starting fights yourself. Come in after the stuns are used.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and pick off heroes from fog."
  },
  {
    "title": "Late game stat thief",
    "goal": "Disperser and Eye of Skadi (pros: about 36-38 minutes) to chase and survive.",
    "loop": "Fight with your team, steal stats from their carry, and Shadow Dance to heal back.",
    "tips": [
      "Keep buyback gold.",
      "Pounce a hero who tries to run."
    ],
    "avoid": "Walking into their vision alone.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and kill heroes who come too close."
  }
];

export default timeline;
