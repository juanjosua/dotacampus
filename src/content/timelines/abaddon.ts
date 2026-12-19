import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Mist Coil offlane",
    "goal": "Survive the offlane with Aphotic Shield and Mist Coil, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Hit the enemy laners when they walk up, Mist Coil them for damage, and shield yourself or your support.",
    "tips": [
      "Mist Coil hurts an enemy or heals an ally, and costs you some health.",
      "Aphotic Shield blocks damage and removes most debuffs.",
      "Curse of Avernus slows the hero you hit and makes your team hit them faster.",
      "A Magic Wand is common early (pros: about 5 minutes)."
    ],
    "avoid": "Using Mist Coil when your health is low. It costs you health.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave for experience, shield yourself, and wait for level 6 and Borrowed Time."
  },
  {
    "title": "Aghanim's Scepter and team saves",
    "goal": "Buy Aghanim's Scepter (pros: about 18 minutes) and save your team with Aphotic Shield.",
    "loop": "Fight with your team, shield the hero they focus, and let Borrowed Time turn damage into healing.",
    "tips": [
      "Borrowed Time turns damage you take into healing.",
      "Aphotic Shield removes stuns from your ally.",
      "Ward their jungle before you gank so you can find a target.",
      "Curse of Avernus slows their carry so your team can catch them."
    ],
    "avoid": "Using Borrowed Time too early. It turns on by itself when you are low.",
    "ahead": "Take towers with your team after every won fight, and keep shielding the ally who goes in first.",
    "behind": "Defend towers with your team and shield the ally they dive, so the dive fails."
  },
  {
    "title": "Blink Dagger and fights",
    "goal": "Buy Blink Dagger (pros: about 26 minutes) and save allies anywhere in the fight.",
    "loop": "Blink to the ally they focus, shield them, and keep hitting their carry with Curse of Avernus.",
    "tips": [
      "Blink lets you reach an ally who is caught.",
      "Aphotic Shield removes most stuns and slows.",
      "Ward around Roshan before your team goes there.",
      "Mist Coil heals an ally from range."
    ],
    "avoid": "Going in alone before your team is close. You can save allies, but not kill alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, and shield the first ally they jump on."
  },
  {
    "title": "Late game protector",
    "goal": "Keep your team alive in big fights with Aphotic Shield and Borrowed Time.",
    "loop": "Stand near your team, shield the ally they focus, and stay in the fight with Borrowed Time.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Vladmir's Offering and Octarine Core are common late items.",
      "Shield your carry right before their damage lands.",
      "Borrowed Time makes you hard to kill."
    ],
    "avoid": "Dying first before you use Borrowed Time. Stay near your team so you can save them.",
    "ahead": "End the game while their heroes are dead, and shield the ally who leads the push.",
    "behind": "Defend your base and shield the ally they jump on first at the ramp."
  }
];

export default timeline;
