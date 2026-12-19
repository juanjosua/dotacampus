import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Quiet lane, Agility up",
    "goal": "Farm the safe lane quietly with Waveform and Adaptive Strike, and buy Power Treads (pros: about 6 minutes).",
    "loop": "Last hit every creep, keep Attribute Shift on Agility when safe, and Waveform away when they gank you.",
    "tips": [
      "Waveform moves you to a spot and hurts enemies in the line.",
      "Attribute Shift moves your stats between Agility and Strength.",
      "Adaptive Strike stuns or pushes a hero, based on your stats.",
      "A Magic Wand is common early (pros: about 3 minutes)."
    ],
    "avoid": "Shifting all to Agility while their supports are near. Keep enough Strength to live through a gank.",
    "ahead": "Push your wave and farm the nearby camps fast with Waveform between waves.",
    "behind": "Farm the wave under your tower, shift to Strength when ganked, and wait for Manta Style."
  },
  {
    "title": "Yasha, Manta Style and farm",
    "goal": "Buy Vladmir's Offering (pros: about 11 minutes), Yasha (pros: about 15 minutes) and Manta Style (pros: about 19 minutes).",
    "loop": "Farm lanes and camps fast with Waveform and Manta illusions, and join fights near you with Adaptive Strike.",
    "tips": [
      "Manta Style makes illusions that farm and push for you.",
      "Shift to Strength before you get stunned.",
      "Ward their jungle before you gank so you can find a target.",
      "Waveform out of fights that turn bad."
    ],
    "avoid": "Fighting with low mana. Morphling needs mana for Waveform to escape when they turn on you.",
    "ahead": "Take towers with your team after every won fight, and push side lanes with illusions.",
    "behind": "Farm safe camps near your towers and shift to Strength when they come for you."
  },
  {
    "title": "Linken's Sphere and the stat dance",
    "goal": "Buy Linken's Sphere or Butterfly, common items here, and win fights by shifting stats.",
    "loop": "Join fights on Agility, shift to Strength when you are hit hard, and Morph a hero to copy their spells.",
    "tips": [
      "Morph turns you into an enemy hero with their spells.",
      "Linken's Sphere stops spells that would catch you.",
      "Ward around Roshan before your team goes there.",
      "Shift back to Agility when it is safe."
    ],
    "avoid": "Staying on Agility while you take burst damage. Shift to Strength before you drop low.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Farm near your towers and fight only when your team is close."
  },
  {
    "title": "Late game carry",
    "goal": "Carry the late fights with Eye of Skadi or Aghanim's Scepter, and keep your Strength ready for burst.",
    "loop": "Wait for their stuns, Waveform in, hit their key hero on Agility, and shift to Strength when they focus you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Morph a strong enemy hero to use their spells against them.",
      "Black King Bar is a common late item.",
      "Waveform out of the fight when it turns bad."
    ],
    "avoid": "Dying first with all stats on Agility. Shift to Strength before their stuns land.",
    "ahead": "End the game while their heroes are dead, with Waveform to reach their base fast.",
    "behind": "Defend your base and shift to Strength when they dive you on the ramp."
  }
];

export default timeline;
