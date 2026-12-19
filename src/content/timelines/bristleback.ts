import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Quill Spray offlane",
    "goal": "Bully the enemy safe lane with Quill Spray and Viscous Nasal Goo, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Spray the wave when the enemy laners stand close, Goo the one who walks up, and turn your back to them when they hit you.",
    "tips": [
      "Quill Spray hurts more each time it hits the same enemy again.",
      "Viscous Nasal Goo slows a hero and lowers their armor.",
      "Bristleback takes less damage from behind and sprays quills when you are hit.",
      "A Magic Wand is common early (pros: about 7 minutes)."
    ],
    "avoid": "Spamming Quill Spray with no mana regen. Keep enough mana to Goo a hero who dives you.",
    "ahead": "Push their T1 with your support and take their jungle camps with Quill Spray.",
    "behind": "Stay near the wave for experience, face away from their hits, and wait for Consecrated Wraps."
  },
  {
    "title": "Vanguard and Blade Mail",
    "goal": "Buy Consecrated Wraps (pros: about 14 minutes) or Vanguard and Blade Mail, and start fighting near your team.",
    "loop": "Farm lanes and camps with Quill Spray, join fights near you, and keep stacking Spray on their heroes.",
    "tips": [
      "Warpath makes you faster and stronger every time you cast a spell.",
      "Blade Mail sends damage back to the heroes who hit you.",
      "Ward their jungle before you gank so you can find a target.",
      "Goo their carry so your team can catch them."
    ],
    "avoid": "Chasing heroes alone into their jungle. Bristleback is slow without Warpath stacks.",
    "ahead": "Take towers with your team after every won fight, and keep spraying their heroes when they defend.",
    "behind": "Farm near your towers with Quill Spray and fight only when your team is close."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 28 minutes) and stand in the middle of fights, stacking Quill Spray.",
    "loop": "Walk into their team with Black King Bar, Goo their carry, spray every few seconds, and turn your back to their damage.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "Turn your back to the heroes who hit hardest.",
      "Ward around Roshan before your team goes there.",
      "Warpath stacks fast in long fights, so stay in them."
    ],
    "avoid": "Facing their carry while they hit you. Bristleback only blocks damage from behind and the sides.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and spray the group that walks up."
  },
  {
    "title": "Late game tank",
    "goal": "Tank long fights with Heart of Tarrasque (pros: about 29 minutes) and keep spraying their whole team.",
    "loop": "Stand in front of your team, Goo their carry, spray until Warpath is full, and turn your back to their damage.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Lotus Orb and Aghanim's Scepter are common late items.",
      "Quill Spray their supports until they must back off.",
      "Heart of Tarrasque heals you fast between fights."
    ],
    "avoid": "Dying first with Black King Bar unused. Turn it on before their stuns land.",
    "ahead": "End the game while their heroes are dead, with Quill Spray on their buildings and creeps.",
    "behind": "Defend your base and spray the group that walks up the ramp."
  }
];

export default timeline;
