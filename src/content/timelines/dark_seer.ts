import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Ion Shell lane",
    "goal": "Farm the offlane with Ion Shell, take experience, and buy Helm of the Dominator (pros: about 8 minutes).",
    "loop": "Ion Shell a creep near the enemy laners, stay near the wave for experience, and Surge away from ganks.",
    "tips": [
      "Ion Shell hurts enemies around the unit it is on.",
      "Surge makes a hero very fast for a few seconds.",
      "Vacuum pulls enemies in an area to one spot.",
      "A Magic Wand is common early (pros: about 11 minutes)."
    ],
    "avoid": "Walking up to their laners without Surge ready. It is your escape.",
    "ahead": "Push their T1 with Ion Shell creeps and take their jungle camps.",
    "behind": "Stay near the wave, Ion Shell creeps for farm, and wait for Orchid Malevolence."
  },
  {
    "title": "Orchid and farm",
    "goal": "Buy Orchid Malevolence (pros: about 16 minutes) and Shiva's Guard (pros: about 20 minutes), and farm with Ion Shell.",
    "loop": "Farm lanes and camps with Ion Shell, join fights near you, and Surge allies into or out of fights.",
    "tips": [
      "Orchid Malevolence silences a hero and adds damage when it ends.",
      "Shiva's Guard slows their attacks and hurts enemies around you.",
      "Ward their jungle before you gank so you can find a target.",
      "Surge your carry so they reach the fight faster."
    ],
    "avoid": "Fighting without Vacuum and Wall of Replica ready. Keep them for big fights.",
    "ahead": "Take towers with your team after every won fight, and push lanes with Ion Shell creeps.",
    "behind": "Farm safe camps near your towers and wait for Blink Dagger before you fight."
  },
  {
    "title": "Blink Dagger and Vacuum",
    "goal": "Buy Blink Dagger (pros: about 22 minutes) and start fights with Vacuum and Wall of Replica.",
    "loop": "Blink into their team, Vacuum them together, and cast Wall of Replica so their copies fight for you.",
    "tips": [
      "Wall of Replica makes copies of enemy heroes who walk through it.",
      "Vacuum then Wall is a strong combo.",
      "Ward around Roshan before your team goes there.",
      "Ion Shell your tanky ally before the fight."
    ],
    "avoid": "Blinking in before your team is in range. Vacuum and Wall need your team to follow up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Vacuum the group that walks up together."
  },
  {
    "title": "Late game combo",
    "goal": "Win big fights with Vacuum and Wall of Replica, and buy Black King Bar (pros: about 27 minutes).",
    "loop": "Stay hidden until they group, Blink in, Vacuum, Wall, and Surge your carry into the fight.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Black King Bar stops their stuns while you fight.",
      "Wall of Replica copies their carry for your team.",
      "Surge your carry when they need to reach the fight."
    ],
    "avoid": "Dying first before you cast Vacuum. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Vacuum ready for their buybacks.",
    "behind": "Defend your base and Vacuum the group that walks up the ramp."
  }
];

export default timeline;
