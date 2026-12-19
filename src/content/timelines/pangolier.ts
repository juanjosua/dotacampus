import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Swashbuckle mid",
    "goal": "Last hit, harass with Swashbuckle, and use Shield Crash to stay safe.",
    "loop": "Swashbuckle through the enemy mid and the wave; it hits many times in a line. Shield Crash to jump away or onto a low hero.",
    "tips": [
      "Power Treads (pros: about 9 minutes).",
      "Lucky Shot slows and lowers armor; it makes your hits hurt more.",
      "Shield Crash gives a shield for each hero you hit."
    ],
    "avoid": "Using Swashbuckle to go forward and then having no Shield Crash to get back.",
    "ahead": "Take the tower and rotate to side lanes with Rolling Thunder at level 6.",
    "behind": "Farm the wave and the camps near mid until Diffusal Blade."
  },
  {
    "title": "Diffusal Blade and Rolling Thunder",
    "goal": "Diffusal Blade (pros: about 12 minutes) and Blink Dagger (about 19).",
    "loop": "Farm lanes with Swashbuckle, then Rolling Thunder into a group, stun them, and Swashbuckle the group while they are stunned.",
    "tips": [
      "Rolling Thunder bounces off walls and trees; aim it carefully.",
      "Blink Dagger lets you start Rolling Thunder from close range.",
      "Diffusal Blade burns mana and slows heroes."
    ],
    "avoid": "Rolling into a narrow place where you bounce away from the enemy.",
    "ahead": "Keep ganking with your team and take the tower after each kill.",
    "behind": "Farm safely and save Rolling Thunder to defend."
  },
  {
    "title": "Aghanim's Scepter and team fights",
    "goal": "Aghanim's Scepter (pros: about 25 minutes) for more power in fights.",
    "loop": "Blink in, Rolling Thunder, Swashbuckle and Shield Crash the group, then roll out.",
    "tips": [
      "Rolling Thunder makes you immune to magic while you roll.",
      "Stun more heroes for a longer fight.",
      "Take Roshan with your team after a won fight."
    ],
    "avoid": "Rolling in before your team is close.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground; roll into the group on the ramp."
  },
  {
    "title": "Late game rolling",
    "goal": "Linken's Sphere or Shiva's Guard (pros: about 33-35 minutes) to fight longer.",
    "loop": "Walk with your team, wait for their spells, then roll in and stun as many heroes as you can.",
    "tips": [
      "Keep buyback gold.",
      "Skull Basher (pros: about 31 minutes) adds a stun to your hits.",
      "Roll in from fog so they cannot see you coming."
    ],
    "avoid": "Using Rolling Thunder to escape when your team needs it to start the fight.",
    "ahead": "End the game while their key heroes are dead.",
    "behind": "Defend your base and roll into them when they group on the ramp."
  }
];

export default timeline;
