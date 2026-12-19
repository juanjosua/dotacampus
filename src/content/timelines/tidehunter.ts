import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Tanky offlane",
    "goal": "Survive the offlane with Kraken Shell, keep the enemy carry's farm low with Gush, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Hit the enemy carry when they walk up for creeps, Gush them when your support can follow, and Anchor Smash the wave to take experience.",
    "tips": [
      "Kraken Shell blocks damage from every attack and removes debuffs after you take enough damage.",
      "Gush slows and lowers armor, so your support's hits land harder.",
      "Anchor Smash also lowers the damage of every enemy it hits.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Gush only to farm creeps. It is your slow for kills and for running away.",
    "ahead": "Push their T1 with your support and take the enemy jungle camps with Anchor Smash.",
    "behind": "Stay near the wave for experience, block harass with Kraken Shell, and wait for level 6 and Ravage."
  },
  {
    "title": "Ravage and Blink Dagger",
    "goal": "Buy Blink Dagger (pros: about 21 minutes) and land Ravage on as many heroes as you can.",
    "loop": "Hide near the fight, blink into the middle of their team, Ravage, and follow with Gush and Anchor Smash.",
    "tips": [
      "Ravage stuns every enemy around you in a large circle.",
      "Consecrated Wraps is a common item before Blink (pros: about 14 minutes).",
      "Aghanim's Scepter often comes right after Blink (pros: about 22 minutes).",
      "Ward the jungle so you know where they group."
    ],
    "avoid": "Using Ravage on one or two heroes when their whole team is coming. Save it for the big fight.",
    "ahead": "Take towers with your team after every won fight, and Ravage the defenders who stand together.",
    "behind": "Defend towers and Ravage them when they group to dive under the building."
  },
  {
    "title": "Fight leader",
    "goal": "Start every big fight with Blink and Ravage, and stay in the fight with Kraken Shell and Anchor Smash.",
    "loop": "Smoke with your team, Blink in, Ravage the group, Anchor Smash to lower their damage, and Gush their carry.",
    "tips": [
      "Anchor Smash makes their whole team hit softer.",
      "Kraken Shell removes many debuffs on its own.",
      "Ward before Roshan and fight in narrow places.",
      "Let them use their big spells before you blink in."
    ],
    "avoid": "Blinking in before your team is in range. Ravage stuns are wasted if nobody hits them.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers, where Ravage catches heroes who walk up together."
  },
  {
    "title": "Late game Ravage",
    "goal": "Land Ravage in every big fight and tank damage with Shiva's Guard (pros: about 34 minutes) or Refresher Orb.",
    "loop": "Stay hidden until they group, Blink in, Ravage, and keep Anchor Smash on them while your team kills.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Ravage in one fight.",
      "Shiva's Guard slows their attacks and adds armor.",
      "Ravage their carry when their Black King Bar has ended."
    ],
    "avoid": "Using Ravage first to start a fight when their Black King Bars are ready. Bait them out first.",
    "ahead": "End the game while their heroes are dead, with Ravage ready for their buybacks.",
    "behind": "Defend your base and Ravage them on the ramp when they walk up together."
  }
];

export default timeline;
