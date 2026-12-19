import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Stones and early rotations",
    "goal": "Win mid with Boulder Smash and Rolling Boulder, and buy Power Treads (pros: about 8 minutes).",
    "loop": "Last hit, Smash a Stone Remnant into the enemy mid, and rotate to side lanes with Rolling Boulder.",
    "tips": [
      "Boulder Smash kicks a unit or stone, hurting and slowing enemies.",
      "Rolling Boulder rolls you forward and stuns the first hero hit.",
      "Geomagnetic Grip pulls a stone or ally to you and silences enemies.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using all your Stone Remnants in lane. Keep some for ganks and escapes.",
    "ahead": "Rotate to a side lane, Roll in, Smash them, and Grip them back to your team.",
    "behind": "Farm the wave under your tower and Roll away when they gank you."
  },
  {
    "title": "Spirit Vessel and team ganks",
    "goal": "Buy Spirit Vessel (pros: about 14 minutes) and gank with your team.",
    "loop": "Smoke with your team, Roll in on a hero, Smash them toward your team, and Grip to silence them.",
    "tips": [
      "Spirit Vessel lowers their healing and hurts them over time.",
      "Magnetize hurts and silences heroes over time.",
      "Ward their jungle before you gank so you can find a target.",
      "Grip an ally to pull them out of danger."
    ],
    "avoid": "Ganking alone with no stones left. You need them to Roll away when they turn.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Defend towers with your team and Smash the divers away from your carry."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Buy Black King Bar (pros: about 23 minutes) and win fights with Magnetize on their whole team.",
    "loop": "Roll into their group, Magnetize them, and kick stones through them to keep Magnetize going.",
    "tips": [
      "Black King Bar stops their stuns while you fight.",
      "A Stone Remnant near a Magnetized hero spreads Magnetize again.",
      "Ward around Roshan before your team goes there.",
      "Kick their carry away from your team with Boulder Smash."
    ],
    "avoid": "Going in alone before your team can follow. Earth Spirit dies fast with no stones left.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Smash the first hero who walks up."
  },
  {
    "title": "Late game control",
    "goal": "Control big fights with Magnetize and stone kicks, and buy Shiva's Guard (pros: about 35 minutes).",
    "loop": "Stay near your team, Roll into their group when your team is ready, Magnetize, and Smash their carry away.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Kaya and Sange and Octarine Core are common late items.",
      "Grip an ally out of a fight they cannot win.",
      "Kick their carry into your team or away from the fight."
    ],
    "avoid": "Dying first before you cast Magnetize. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with stones ready for their buybacks.",
    "behind": "Defend your base and Magnetize the group that walks up the ramp."
  }
];

export default timeline;
