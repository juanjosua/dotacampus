import type { TimelinePhase } from "@/schemas/guide.schema";

// 0-10, 10-20, 20-30 and 30+ minutes
const timeline: TimelinePhase[] = [
  {
    "title": "Fissure and roaming",
    "goal": "Help your lane with Fissure and Enchant Totem, and roam to other lanes for kills.",
    "loop": "Fissure the enemy laners when your carry can follow, block their escape path, and pull the small camp.",
    "tips": [
      "Fissure stuns enemies in a line and makes a wall that blocks their path.",
      "Enchant Totem makes your next hit much stronger.",
      "Aftershock stuns enemies near you every time you cast a spell.",
      "A Magic Wand is common early (pros: about 6 minutes)."
    ],
    "avoid": "Using Fissure to block your own team. Aim it so only their heroes are stuck.",
    "ahead": "Rotate to mid at level 6 and gank with Fissure and Echo Slam.",
    "behind": "Stay near your tower and Fissure the hero who dives your carry."
  },
  {
    "title": "Blink Dagger and Echo Slam",
    "goal": "Buy Blink Dagger and start fights with Echo Slam when their team stands close.",
    "loop": "Smoke with your team, Blink into their group, Echo Slam, and Fissure the heroes who try to run.",
    "tips": [
      "Echo Slam does more damage for every enemy near you.",
      "Blink in from the fog so they cannot react.",
      "Ward their jungle before you gank so you can find a target.",
      "Enchant Totem after Echo Slam triggers Aftershock and stuns them again."
    ],
    "avoid": "Echo Slamming one hero when their team is far. Wait for a group.",
    "ahead": "Take towers with your team after every won fight, and keep catching heroes with Blink.",
    "behind": "Defend towers with your team and Echo Slam the divers under your tower."
  },
  {
    "title": "Big Echo Slams",
    "goal": "Buy Aghanim's Shard or Aghanim's Scepter, common items here, and land big Echo Slams.",
    "loop": "Hide in the fog near their team, Blink in, Echo Slam, and Fissure the heroes who escape.",
    "tips": [
      "Creeps and illusions near them make Echo Slam stronger.",
      "Aftershock stuns enemies near you every time you cast a spell.",
      "Ward around Roshan before your team goes there.",
      "Let their supports use their spells first."
    ],
    "avoid": "Blinking in before your team is in range. Your stuns end before they arrive.",
    "ahead": "Take Roshan after a won fight and push high ground with the Aegis.",
    "behind": "Fight only near your towers and Echo Slam the group that walks up together."
  },
  {
    "title": "Late game initiator",
    "goal": "Start every big fight with Blink and Echo Slam, and buy Black King Bar, a common late item.",
    "loop": "Stay hidden until they group, Blink in, Echo Slam, and stun them again with Aftershock and Fissure.",
    "tips": [
      "Keep buyback gold in the late game.",
      "Black King Bar lets you Blink in through their stuns.",
      "Echo Slam their group on the high-ground ramp when they defend.",
      "Fissure blocks their escape after Echo Slam."
    ],
    "avoid": "Dying first before you cast Echo Slam. Stay hidden until they commit.",
    "ahead": "End the game while their heroes are dead, with Echo Slam ready for their buybacks.",
    "behind": "Defend your base and Echo Slam them on the ramp when they walk up together."
  }
];

export default timeline;
