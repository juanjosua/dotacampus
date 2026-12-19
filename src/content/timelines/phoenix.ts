import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fire Spirits and Icarus Dive lane",
    "goal": "Help your lane with Fire Spirits and Icarus Dive, and buy Tranquil Boots (pros: about 9 minutes).",
    "loop": "Fire Spirits the enemy laners, Icarus Dive through them when your carry can follow, and pull the small camp.",
    "tips": [
      "Fire Spirits burn enemies and slow their attacks.",
      "Icarus Dive flies you forward, burns, and slows enemies you pass.",
      "Sun Ray hurts enemies and heals allies in a line.",
      "A Magic Wand is common early (pros: about 9 minutes)."
    ],
    "avoid": "Using Icarus Dive with low health. It costs some of your health.",
    "ahead": "Rotate to mid at level 6 and gank with Icarus Dive and Fire Spirits.",
    "behind": "Stay near your tower and Fire Spirits the hero who dives your carry."
  },
  {
    "title": "Supernova and fights",
    "goal": "Use Supernova at level 6 in fights, and save your team with Sun Ray.",
    "loop": "Fight with your team, Fire Spirits their group, Icarus Dive in, and Supernova when they jump on you.",
    "tips": [
      "Supernova turns you into an egg; if they do not break it, you come back and stun them.",
      "Sun Ray heals allies and burns enemies.",
      "Ward their jungle before you gank so you can find a target.",
      "Supernova near your team so they protect the egg."
    ],
    "avoid": "Casting Supernova where their team can break the egg fast. Cast it near your team.",
    "ahead": "Take towers with your team after every won fight, and keep ganking with Icarus Dive.",
    "behind": "Defend towers with your team and Supernova when they dive under your tower."
  },
  {
    "title": "Team fights",
    "goal": "Hurt their team with Fire Spirits and Supernova in every fight, and buy Solar Crest or Consecrated Wraps.",
    "loop": "Fire Spirits their group, Icarus Dive in, and Supernova when their team bunches up around you.",
    "tips": [
      "Fire Spirits make their whole team hit slower.",
      "Sun Ray heals your team in long fights.",
      "Ward around Roshan before your team goes there.",
      "Supernova on top of their group stuns them all."
    ],
    "avoid": "Diving in before your team is close. Your egg breaks fast alone.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Supernova the group that walks up."
  },
  {
    "title": "Late game support",
    "goal": "Keep your team alive with Sun Ray and stun their team with Supernova, and buy Shiva's Guard (pros: about 33 minutes).",
    "loop": "Stay near your team, Fire Spirits their group, Sun Ray your allies, and Supernova when they come for you.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Refresher Orb gives you a second Supernova in one fight.",
      "Aghanim's Scepter lets you take an ally into Supernova.",
      "Aeon Disk keeps you alive when they jump you."
    ],
    "avoid": "Dying first before you cast Supernova. Wait for them to commit, then turn into the egg.",
    "ahead": "End the game while their heroes are dead, with Supernova ready for their buybacks.",
    "behind": "Defend your base and cast Supernova when they walk up the ramp next to you."
  }
];

export default timeline;
