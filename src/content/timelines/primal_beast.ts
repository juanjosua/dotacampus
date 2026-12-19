import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Onslaught offlane",
    "goal": "Take experience, harass with Trample, and stun with Onslaught.",
    "loop": "Charge Onslaught and run into the enemy to stun them, then Trample around them for damage.",
    "tips": [
      "Phase Boots (pros: about 6 minutes).",
      "Uproar makes you tougher and adds damage when you take hits.",
      "Pulverize at level 6 grabs a hero and smashes the area around them."
    ],
    "avoid": "Charging Onslaught into the enemy tower.",
    "ahead": "Kill the enemy support with Onslaught and Pulverize.",
    "behind": "Farm the camps near your lane with Trample."
  },
  {
    "title": "Blink Dagger and Pulverize",
    "goal": "Blink Dagger (pros: about 19 minutes) to start fights.",
    "loop": "Blink in, Onslaught the group, Trample, and Pulverize their key hero.",
    "tips": [
      "Pulverize hurts everyone near the hero you grab.",
      "Uproar before a fight for more armor.",
      "Trample hits many heroes as you walk."
    ],
    "avoid": "Blinking in on one hero next to four.",
    "ahead": "Smoke with your team and catch them in their jungle.",
    "behind": "Farm safely and save Pulverize to defend."
  },
  {
    "title": "Black King Bar and fights",
    "goal": "Black King Bar (pros: about 22 minutes) to stay in the fight.",
    "loop": "Black King Bar, Onslaught into the group, Trample, and Pulverize their carry.",
    "tips": [
      "Aghanim's Scepter (pros: about 30 minutes) gives more power.",
      "Trample through the group.",
      "Fight near Roshan."
    ],
    "avoid": "Starting fights without your team. Your spells set up kills; your team must be there to finish them.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Defend high ground and Onslaught them on the ramp."
  },
  {
    "title": "Late game tank",
    "goal": "Heart of Tarrasque (pros: about 32 minutes) to stay alive.",
    "loop": "Walk in front, Onslaught the group, and Pulverize their carry.",
    "tips": [
      "Keep buyback gold.",
      "Trample buildings after fights."
    ],
    "avoid": "Showing yourself before the fight. If they see you, they spread out and your big spell catches only one hero.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and Onslaught them on the ramp."
  }
];

export default timeline;
