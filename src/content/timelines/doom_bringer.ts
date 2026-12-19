import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Devour and farm the offlane",
    "goal": "Farm the offlane with Devour, take experience, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Devour a creep for gold, hit the enemy laners when they walk up, and stay near the wave for experience.",
    "tips": [
      "Devour eats a creep and gives you its gold and sometimes its skills.",
      "Scorched Earth burns enemies around you and heals you.",
      "Infernal Blade burns a hero and stuns them.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Fighting early with Devour on cooldown. Keep a strong creep for its skill if you need it.",
    "ahead": "Push their T1 with your support and farm their jungle with Scorched Earth.",
    "behind": "Stay near the wave, Devour for gold, and wait for Drum of Endurance."
  },
  {
    "title": "Drum, Radiance and Doom",
    "goal": "Buy Drum of Endurance (pros: about 12 minutes) and Radiance (pros: about 19 minutes), and Doom their key hero.",
    "loop": "Farm lanes and camps with Radiance, join fights near you, and cast Doom on the hero they need most.",
    "tips": [
      "Doom silences a hero and hurts them for a long time.",
      "Radiance burns every enemy near you, so camps die as you pass.",
      "Ward the jungle so you see who comes.",
      "Scorched Earth makes you faster, which helps you reach fights."
    ],
    "avoid": "Using Doom on a hero who does not matter. Doom their carry or their best spell user.",
    "ahead": "Take towers with your team after every won fight, and farm their jungle with Radiance.",
    "behind": "Farm near your towers and Doom the hero who dives your base."
  },
  {
    "title": "Blink Dagger and Black King Bar",
    "goal": "Buy Blink Dagger (pros: about 21 minutes) and Black King Bar (pros: about 26 minutes), and Doom their key hero in every fight.",
    "loop": "Blink into their team, Black King Bar, Doom their carry, and keep burning them with Radiance and Scorched Earth.",
    "tips": [
      "Black King Bar stops their stuns while you cast Doom.",
      "Doom their carry or their best spell user so they cannot cast.",
      "Ward around Roshan before your team goes there.",
      "Infernal Blade burns heroes for a long time."
    ],
    "avoid": "Blinking in before your team is in range. Doom works best when your team follows.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Doom the first hero who walks up."
  },
  {
    "title": "Late game tank",
    "goal": "Tank big fights with Heart of Tarrasque, a common late item, and Doom their key hero.",
    "loop": "Stand in the middle of fights with Radiance on, Doom their carry, and keep hitting them with Infernal Blade.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Aghanim's Scepter and Overwhelming Blink are common late items.",
      "Doom their carry before they buy back.",
      "Radiance burns their whole team in long fights."
    ],
    "avoid": "Dying first before you cast Doom. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Doom ready for their buybacks.",
    "behind": "Defend your base and Doom the first core who walks up the ramp."
  }
];

export default timeline;
