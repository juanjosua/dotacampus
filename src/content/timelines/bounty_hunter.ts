import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Shuriken Toss and Jinada lane",
    "goal": "Harass with Jinada, stop heroes with Shuriken Toss, and roam to other lanes early.",
    "loop": "Jinada hits harder and steals gold from the hero you hit. Shuriken Toss stuns a hero and bounces to others you have tracked.",
    "tips": [
      "Tranquil Boots (pros: about 8 minutes).",
      "Shadow Walk makes you invisible; use it to gank or escape.",
      "Track at level 6 gives vision of a hero and extra gold to your team when they die."
    ],
    "avoid": "Walking into Sentry Wards while in Shadow Walk. They see you.",
    "ahead": "Roam to mid and kill heroes with Track and Shuriken Toss.",
    "behind": "Stay near your lane, ward, and keep your carry safe."
  },
  {
    "title": "Track everyone",
    "goal": "Essence Distiller (pros: about 18 minutes) and Track every enemy hero you see.",
    "loop": "Walk invisible around the map, Track heroes, and help your team kill them for extra gold.",
    "tips": [
      "Track gives your team extra gold when that hero dies.",
      "Track shows where a hero is, even when they go invisible.",
      "Jinada steals gold from enemy heroes."
    ],
    "avoid": "Tracking only one hero. Keep Track on as many heroes as you can.",
    "ahead": "Keep ganking with your team and take towers.",
    "behind": "Ward the map and Track the enemy carry so your team knows where they are."
  },
  {
    "title": "Eul's Scepter and fights",
    "goal": "Eul's Scepter of Divinity (pros: about 25 minutes) to save yourself and set up kills.",
    "loop": "Shadow Walk into fights, Track the enemy carry, and Shuriken Toss to stun several heroes.",
    "tips": [
      "Shuriken Toss bounces between tracked heroes.",
      "Force Staff (pros: about 28 minutes) saves allies.",
      "Ward around Roshan."
    ],
    "avoid": "Being seen by Sentry Wards before the fight.",
    "ahead": "Take Roshan with your team and push high ground with the Aegis.",
    "behind": "Defend high ground and Track their carry."
  },
  {
    "title": "Late game vision",
    "goal": "Vladmir's Offering (pros: about 31 minutes) to help your team.",
    "loop": "Walk invisible, Track their heroes, and Shuriken Toss in fights.",
    "tips": [
      "Keep buyback gold.",
      "Track helps your team find heroes who hide."
    ],
    "avoid": "Dying first in a fight. Stay behind your team until the enemy shows where it will attack.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Track the heroes who come."
  }
];

export default timeline;
