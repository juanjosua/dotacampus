import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Glaives in lane",
    "goal": "Harass with Glaives of Wisdom and keep your carry safe in lane.",
    "loop": "Hit the enemy laner with Glaives of Wisdom when they last hit, and Arcane Curse them when they cast.",
    "tips": [
      "Power Treads are the most common first boots.",
      "Arcane Curse lasts longer when they cast spells.",
      "Last Word silences a hero who casts near you."
    ],
    "avoid": "Trading hits under the enemy tower. Harass when they come to last hit.",
    "ahead": "Rotate to mid and silence the enemy mid so your mid can kill them.",
    "behind": "Stay near your tower, pull waves, and Last Word the hero who dives your carry."
  },
  {
    "title": "Global Silence fights",
    "goal": "Global Silence at level 6 and fights with your team.",
    "loop": "Join your team, wait for them to start, and Global Silence so their spells fail.",
    "tips": [
      "Silence after they commit, not before.",
      "Arcane Curse the group before the fight.",
      "Force Staff is common to save allies."
    ],
    "avoid": "Using Global Silence before the fight starts. They wait it out and then fight.",
    "ahead": "Take towers with your team after every won fight.",
    "behind": "Defend towers and silence their dive so your team can turn it."
  },
  {
    "title": "Save and silence",
    "goal": "Force Staff and Glimmer Cape are common items to save yourself and allies.",
    "loop": "Stay behind your team, silence their key fight, and save allies with items.",
    "tips": [
      "Glimmer Cape hides an ally.",
      "Last Word stops a caster.",
      "Ward before fights."
    ],
    "avoid": "Standing in front of your team. You have little health.",
    "ahead": "Take Roshan with your team, then push high ground with Global Silence ready.",
    "behind": "Defend high ground and silence them when they climb the ramp."
  },
  {
    "title": "Late game silence",
    "goal": "Refresher Orb is common to cast Global Silence twice in one fight.",
    "loop": "Keep Global Silence for the big fight, and silence their whole team when they commit.",
    "tips": [
      "Keep buyback gold if you can.",
      "Glaives hurt more with more intelligence.",
      "Scythe of Vyse is a common late item."
    ],
    "avoid": "Dying first in the fight before you cast Global Silence.",
    "ahead": "End the game while their heroes are dead.",
    "behind": "Defend your base and silence them on the ramp."
  }
];

export default timeline;
