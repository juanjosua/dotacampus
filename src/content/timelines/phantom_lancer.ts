import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Spirit Lance lane",
    "goal": "Last hit well and harass with Spirit Lance.",
    "loop": "Spirit Lance the enemy who comes close, then hit them with your illusions.",
    "tips": [
      "Power Treads (pros: about 6 minutes).",
      "Doppelganger dodges spells and makes illusions; use it to escape or confuse.",
      "Phantom Rush gives a quick jump toward the hero you attack."
    ],
    "avoid": "Using all your mana on harass and having no Doppelganger to escape.",
    "ahead": "Push the lane and farm the enemy small camp.",
    "behind": "Farm the jungle and wait for Diffusal Blade."
  },
  {
    "title": "Diffusal Blade and illusions",
    "goal": "Yasha and Diffusal Blade (pros: about 13-17 minutes).",
    "loop": "Your illusions burn mana with Diffusal Blade; farm lanes and attack heroes with low mana.",
    "tips": [
      "Juxtapose makes more illusions the more you hit.",
      "Manta Style (pros: about 19 minutes) adds more illusions.",
      "Farm two camps at once with illusions."
    ],
    "avoid": "Fighting a hero who clears illusions with one spell when it is ready.",
    "ahead": "Push lanes with illusions and take towers.",
    "behind": "Farm safely and wait for Manta Style."
  },
  {
    "title": "Illusion army",
    "goal": "Aghanim's Scepter (pros: about 23 minutes) for more illusions.",
    "loop": "Push lanes with illusions while your team holds the middle, then join fights.",
    "tips": [
      "Eye of Skadi (pros: about 32 minutes) slows heroes so they cannot run.",
      "Doppelganger hides which PL is real.",
      "Burn their mana before they fight."
    ],
    "avoid": "Fighting where they have many spells that hit groups.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Split push lanes and come back only for fights."
  },
  {
    "title": "Late game illusions",
    "goal": "Bloodthorn and Heart of Tarrasque (pros: about 37 minutes) to win long fights.",
    "loop": "Push lanes, join fights at the right time, and burn mana with your illusions.",
    "tips": [
      "Keep buyback gold.",
      "Spread illusions so their spells hit fewer of them."
    ],
    "avoid": "Walking in after their big area spells are ready.",
    "ahead": "End the game with your illusions taking buildings.",
    "behind": "Split push and defend with your illusions."
  }
];

export default timeline;
