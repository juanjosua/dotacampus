import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Thunder Clap offlane",
    "goal": "Survive the offlane with Thunder Clap and Drunken Brawler, and buy Phase Boots (pros: about 8 minutes).",
    "loop": "Hit the enemy laners when they walk up, Thunder Clap them when they stand close, and stay near the wave for experience.",
    "tips": [
      "Thunder Clap hurts and slows enemies around you.",
      "Cinder Brew slows enemies and burns them if you hit them with a spell.",
      "Drunken Brawler gives you dodge or critical hits, depending on the stance.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Fighting early without Primal Split. Brewmaster is much weaker before level 6.",
    "ahead": "Push their T1 with your support and take their jungle camps while their carry is in lane.",
    "behind": "Stay near the wave for experience, Thunder Clap from close, and wait for level 6 and Primal Split."
  },
  {
    "title": "Hand of Midas and Primal Split",
    "goal": "Buy Hand of Midas (pros: about 13 minutes) and Aghanim's Scepter (pros: about 21 minutes), and fight with Primal Split.",
    "loop": "Join fights near you, Primal Split, stun their key hero with Hurl Boulder, and Cyclone their carry out of the fight.",
    "tips": [
      "Primal Split turns you into several spirits, each with its own skills.",
      "The Earth spirit can stun a hero with Hurl Boulder.",
      "Ward their jungle before you gank so you can find a target.",
      "The Storm spirit can Cyclone a hero so they cannot fight."
    ],
    "avoid": "Splitting before their stuns are used. Your spirits die fast when they focus them one by one.",
    "ahead": "Take towers with your team after every won fight, and keep joining fights with Primal Split ready.",
    "behind": "Defend towers with your team and Split when they dive, so they fight your spirits under the tower."
  },
  {
    "title": "Blink Dagger and big splits",
    "goal": "Buy Blink Dagger (pros: about 25 minutes) and start fights with Thunder Clap and Primal Split.",
    "loop": "Blink into their team, Thunder Clap, Primal Split, and use each spirit's skills on their key heroes.",
    "tips": [
      "Blink lets you start the fight before they can run.",
      "Cyclone their carry so your team can kill the others first.",
      "Ward around Roshan before your team goes there.",
      "Hurl Boulder their support before they use their saves."
    ],
    "avoid": "Blinking in before your team is ready to follow. Your spirits cannot win the fight alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Split when they walk up together."
  },
  {
    "title": "Late game control",
    "goal": "Control big fights with Primal Split, and buy Assault Cuirass (pros: about 34 minutes) or Refresher Orb.",
    "loop": "Stay near your team, Blink in when they group, Primal Split, and Cyclone their carry out of the fight.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Primal Split in one fight.",
      "Cyclone their carry when they jump on your team.",
      "Black King Bar and Aeon Disk are common late items."
    ],
    "avoid": "Dying first before you cast Primal Split. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Primal Split ready for their buybacks.",
    "behind": "Defend your base and Split when they walk up the ramp together."
  }
];

export default timeline;
