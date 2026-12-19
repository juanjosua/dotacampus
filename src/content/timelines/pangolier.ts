import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Swashbuckle mid",
    "goal": "Win mid with Swashbuckle and Shield Crash, and buy Power Treads (pros: about 9 minutes).",
    "loop": "Last hit, Swashbuckle through the enemy mid when they stand close, and Shield Crash away when they trade back.",
    "tips": [
      "Swashbuckle dashes you forward and slashes enemies in a line.",
      "Shield Crash jumps you up and lowers damage you take.",
      "Lucky Shot gives your hits a chance to weaken enemies.",
      "A Magic Wand is common early (pros: about 4 minutes)."
    ],
    "avoid": "Using Swashbuckle and Shield Crash to farm. Keep one ready to escape a gank.",
    "ahead": "Gank a side lane with Rolling Thunder after level 6, then come back for the mid wave.",
    "behind": "Farm the wave under your tower and save Shield Crash to escape."
  },
  {
    "title": "Diffusal Blade and Rolling Thunder",
    "goal": "Buy Diffusal Blade (pros: about 12 minutes) and gank with Rolling Thunder.",
    "loop": "Roll into a hero, stun them, Swashbuckle, and hit them with Diffusal Blade to slow and burn mana.",
    "tips": [
      "Rolling Thunder rolls you fast and stuns heroes you hit.",
      "Diffusal Blade burns mana with every hit and can slow a hero.",
      "Ward their jungle before you gank so you can find a target.",
      "Shield Crash during Rolling Thunder to jump and hit heroes nearby."
    ],
    "avoid": "Rolling into their whole team. You get stuck when the roll ends.",
    "ahead": "Take towers with your team after every won fight, and keep ganking lanes.",
    "behind": "Farm safe camps near your towers and catch heroes who walk alone."
  },
  {
    "title": "Aghanim's Scepter and team fights",
    "goal": "Buy Blink Dagger (pros: about 19 minutes) and Aghanim's Scepter (pros: about 25 minutes), and roll into their group.",
    "loop": "Wait for their team to group, Roll in, stun many heroes, Swashbuckle, and Shield Crash out.",
    "tips": [
      "Rolling Thunder stuns every hero you hit.",
      "Shiva's Guard is a common item for this hero.",
      "Ward around Roshan before your team goes there.",
      "Roll through their supports first; they hold the stuns."
    ],
    "avoid": "Rolling in before your team is close. Your stuns need your team to follow up.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and roll into the group that walks up."
  },
  {
    "title": "Late game rolling",
    "goal": "Start big fights with Rolling Thunder, and buy Linken's Sphere or Octarine Core, common late items.",
    "loop": "Wait in the fog, Roll into their group when they stand close, stun many heroes, and jump out with Shield Crash.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Linken's Sphere stops spells that would catch you.",
      "Roll into their backline before you hit their carry.",
      "Disperser is a common late item for this hero."
    ],
    "avoid": "Dying first before you cast Rolling Thunder. Wait for their stuns to land on someone else.",
    "ahead": "End the game while their heroes are dead, with Rolling Thunder ready for their buybacks.",
    "behind": "Defend your base and roll into the group that walks up the ramp."
  }
];

export default timeline;
